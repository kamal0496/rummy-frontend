import { useState } from 'react';
import { completeGame } from '../api/gamesApi';
import ConfirmDialog from './ConfirmDialog';
import { lowestActivePlayers } from '../utils/scoreboard';

export default function CompleteGameDialog({ gameId, standings, onCompleted, onClose }) {
  const candidates = lowestActivePlayers(standings);
  const isTie = candidates.length > 1;
  const [pickedId, setPickedId] = useState(null);

  const winner = isTie ? candidates.find((p) => p.playerId === pickedId) : candidates[0];

  async function handleConfirm() {
    await completeGame(gameId, winner.playerId);
    onCompleted();
  }

  return (
    <ConfirmDialog
      title="Complete game?"
      confirmLabel="Complete game"
      confirmDisabled={!winner}
      onConfirm={handleConfirm}
      onClose={onClose}
    >
      {candidates.length === 0 && <p>There are no active players to pick a winner from.</p>}

      {candidates.length === 1 && (
        <p>
          The winner will be <strong>{winner.playerName}</strong>, who has the lowest total (
          {winner.totalScore}).
        </p>
      )}

      {isTie && (
        <fieldset className="field">
          <legend>
            {candidates.length} players are tied on {candidates[0].totalScore}. Choose the winner:
          </legend>
          {candidates.map((player) => (
            <label key={player.playerId} className="radio-row">
              <input
                type="radio"
                name="winner"
                checked={pickedId === player.playerId}
                onChange={() => setPickedId(player.playerId)}
              />
              {player.playerName}
            </label>
          ))}
        </fieldset>
      )}

      <p className="muted">No more rounds can be added after this.</p>
    </ConfirmDialog>
  );
}