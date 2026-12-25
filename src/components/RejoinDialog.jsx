import { rejoinPlayer } from '../api/gamesApi';
import ConfirmDialog from './ConfirmDialog';

export default function RejoinDialog({ gameId, player, rejoinScore, onRejoined, onClose }) {
  async function handleConfirm() {
    const scoreboard = await rejoinPlayer(gameId, player.playerId);
    onRejoined(scoreboard);
  }

  return (
    <ConfirmDialog
      title={`Rejoin ${player.playerName}?`}
      confirmLabel="Rejoin"
      onConfirm={handleConfirm}
      onClose={onClose}
    >
      <p>
        <strong>{player.playerName}</strong> comes back with <strong>{rejoinScore}</strong>{' '}
        points: the highest active total ({rejoinScore - 1}) plus 1.
      </p>
      <p className="muted">
        Their earlier round scores are replaced by this single carry-over score.
      </p>
    </ConfirmDialog>
  );
}