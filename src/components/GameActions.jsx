import { useState } from 'react';
import { cancelGame } from '../api/gamesApi';
import AddPlayerModal from './AddPlayerModal';
import AddRoundModal from './AddRoundModal';
import CompleteGameDialog from './CompleteGameDialog';
import ConfirmDialog from './ConfirmDialog';
import UndoRoundDialog from './UndoRoundDialog';
import { GAME_STATUS } from '../utils/constants';
import { MAX_PLAYERS } from '../utils/gameForm';
import { playersInSeatOrder, undoBlockedReason } from '../utils/scoreboard';

export default function GameActions({ scoreboard, onScoreboardChange, onReload }) {
  const [dialog, setDialog] = useState(null); // 'round' | 'player' | 'complete' | 'cancel' | 'undo' | null

  const { gameId, status, standings, latestRound } = scoreboard;
  const isStarted = status === GAME_STATUS.STARTED;
  const isInProgress = status === GAME_STATUS.IN_PROGRESS;
  const isCompleted = status === GAME_STATUS.COMPLETED;
  const isPlayable = isStarted || isInProgress;

  // A game finished by its last round can be reopened by undoing that round.
  // Cancelled games are final.
  const canUndo = latestRound > 0 && (isInProgress || isCompleted);
  if (!isPlayable && !canUndo) return null;

  const undoBlocked = canUndo ? undoBlockedReason(scoreboard) : null;
  const activePlayers = playersInSeatOrder(standings).filter((player) => !player.isOut);
  const enoughPlayers = activePlayers.length >= 2;

  const closeDialog = () => setDialog(null);

  // For actions whose response isn't a scoreboard: refetch it, then close
  function refreshAndClose() {
    onReload();
    closeDialog();
  }

  return (
    <div className="action-bar">
      {isPlayable && (
        <button
          type="button"
          className="button"
          disabled={!enoughPlayers}
          onClick={() => setDialog('round')}
        >
          + Add round
        </button>
      )}

      {canUndo && (
        <button
          type="button"
          className="button button-secondary"
          disabled={Boolean(undoBlocked)}
          onClick={() => setDialog('undo')}
        >
          Undo last round
        </button>
      )}

      {isStarted && standings.length < MAX_PLAYERS && (
        <button type="button" className="button button-secondary" onClick={() => setDialog('player')}>
          + Add player
        </button>
      )}

      {isInProgress && (
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setDialog('complete')}
        >
          Complete game
        </button>
      )}

      {isPlayable && (
        <button
          type="button"
          className="button button-secondary button-danger-outline"
          onClick={() => setDialog('cancel')}
        >
          Cancel game
        </button>
      )}

      {isPlayable && !enoughPlayers && (
        <span className="muted">At least 2 active players are needed.</span>
      )}
      {undoBlocked && <span className="muted">{undoBlocked}</span>}

      {dialog === 'round' && (
        <AddRoundModal
          gameId={gameId}
          players={activePlayers}
          nextRound={latestRound + 1}
          onSaved={(updated) => {
            onScoreboardChange(updated);
            closeDialog();
          }}
          onClose={closeDialog}
        />
      )}

      {dialog === 'undo' && (
        <UndoRoundDialog
          scoreboard={scoreboard}
          onUndone={(updated) => {
            onScoreboardChange(updated);
            closeDialog();
          }}
          onClose={closeDialog}
        />
      )}

      {dialog === 'player' && (
        <AddPlayerModal
          gameId={gameId}
          existingNames={standings.map((player) => player.playerName)}
          onAdded={refreshAndClose}
          onClose={closeDialog}
        />
      )}

      {dialog === 'complete' && (
        <CompleteGameDialog
          gameId={gameId}
          standings={standings}
          onCompleted={refreshAndClose}
          onClose={closeDialog}
        />
      )}

      {dialog === 'cancel' && (
        <ConfirmDialog
          title="Cancel this game?"
          confirmLabel="Cancel game"
          dismissLabel="Keep game"
          danger
          onConfirm={async () => {
            await cancelGame(gameId);
            refreshAndClose();
          }}
          onClose={closeDialog}
        >
          <p>Scores are kept, but no more rounds can be added. This can't be undone.</p>
        </ConfirmDialog>
      )}
    </div>
  );
}