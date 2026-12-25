import { undoRound } from '../api/gamesApi';
import ConfirmDialog from './ConfirmDialog';
import { GAME_STATUS, ROUND_STATUS_LABEL } from '../utils/constants';

export default function UndoRoundDialog({ scoreboard, onUndone, onClose }) {
  const { gameId, status, latestRound, standings, rounds } = scoreboard;
  const latest = rounds[rounds.length - 1];
  const nameById = new Map(standings.map((p) => [p.playerId, p.playerName]));

  async function handleConfirm() {
    const updated = await undoRound(gameId, latestRound);
    onUndone(updated);
  }

  return (
    <ConfirmDialog
      title={`Undo round ${latestRound}?`}
      confirmLabel="Undo round"
      danger
      onConfirm={handleConfirm}
      onClose={onClose}
    >
      <p>These scores will be deleted:</p>
      <ul className="undo-list">
        {latest.scores.map((score) => (
          <li key={score.playerId}>
            <strong>{nameById.get(score.playerId)}</strong>: {score.score}{' '}
            <span className="muted">({ROUND_STATUS_LABEL[score.roundStatus]})</span>
          </li>
        ))}
      </ul>
      {status === GAME_STATUS.COMPLETED && (
        <p>This round ended the game, so the game will be reopened and the winner cleared.</p>
      )}
      <p className="muted">Anyone eliminated by this round comes back in.</p>
    </ConfirmDialog>
  );
}