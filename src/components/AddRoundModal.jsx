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

export default function AddRoundModal({ gameId, players, nextRound, onSaved, onClose }) {
  const [rows, setRows] = useState(() => createRows(players));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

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
    if (submitting) return;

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
            Cancel
          </button>
          <button type="submit" className="button" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save round'}
          </button>
        </div>
      </form>
    </Modal>
  );
}