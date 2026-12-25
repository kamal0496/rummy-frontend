import { useState } from 'react';
import { submitRound } from '../api/gamesApi';
import ErrorMessage from './ErrorMessage';
import Modal from './Modal';
import PlayerRoundRow from './PlayerRoundRow';
import {
  buildPayload,
  createRows,
  validateRound,
  withPoints,
  withStatus,
} from '../utils/roundForm';

// Identifies the state of the game this form was built from
const fingerprint = (players, round) => `${round}:${players.map((p) => p.playerId).join(',')}`;

export default function AddRoundModal({ gameId, players, nextRound, onSaved, onClose }) {
  const [rows, setRows] = useState(() => createRows(players));
  const [openedWith] = useState(() => fingerprint(players, nextRound));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // The scoreboard refreshes in the background. If the round number or the active players changed
  // since this form opened, another device changed the game, and saving now could record the
  // same round twice.
  const stale = fingerprint(players, nextRound) !== openedWith;

  function changeStatus(playerId, status) {
    setRows((current) => withStatus(current, playerId, status));
    setErrors({});
  }

  function changePoints(playerId, points) {
    setRows((current) => withPoints(current, playerId, points));
    setErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting || stale) return;

    const found = validateRound(rows);
    setErrors(found);
    setServerError(null);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      const scoreboard = await submitRound(gameId, buildPayload(rows));
      onSaved(scoreboard); // the parent updates the page and closes this modal
    } catch (err) {
      setServerError(err);
      setSubmitting(false); // the form stays filled in so the user can retry
    }
  }

  return (
    <Modal title={`Round ${nextRound}`} onClose={onClose}>
      <form className="round-form" onSubmit={handleSubmit} noValidate>
        {stale && (
          <div className="alert" role="alert">
            <p>
              This game changed while you were entering scores (another device may have saved a
              round). Close this window and check the scoreboard first.
            </p>
          </div>
        )}

        <p className="muted">Pick each player's result. Exactly one winner per round.</p>

        {rows.map((row) => (
          <PlayerRoundRow
            key={row.playerId}
            row={row}
            error={errors.byPlayer?.[row.playerId]}
            onStatusChange={changeStatus}
            onPointsChange={changePoints}
          />
        ))}

        {errors.general && <p className="field-error">{errors.general}</p>}
        <ErrorMessage error={serverError} />

        <div className="form-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>
            {stale ? 'Close' : 'Cancel'}
          </button>
          <button type="submit" className="button" disabled={submitting || stale}>
            {submitting ? 'Saving...' : 'Save round'}
          </button>
        </div>
      </form>
    </Modal>
  );
}