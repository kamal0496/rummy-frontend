import { useState } from 'react';
import PlayerStandingRow from './PlayerStandingRow';
import RejoinDialog from './RejoinDialog';
import { GAME_STATUS } from '../utils/constants';
import { addRanks, rejoinScoreFor } from '../utils/scoreboard';

export default function StandingsList({ scoreboard, onScoreboardChange }) {
  const { gameId, status, maxPoints, winnerId, standings } = scoreboard;
  const [rejoinTarget, setRejoinTarget] = useState(null);

  const ranked = addRanks(standings);

  // Rejoin only exists in pool games that are in progress
  const rejoinApplies = status === GAME_STATUS.IN_PROGRESS && maxPoints != null;
  const rejoinScore = rejoinScoreFor(standings);
  const rejoinBlocked = rejoinScore == null || rejoinScore >= maxPoints; // the backend refuses this too

  return (
    <section>
      <h2 className="section-title">Standings</h2>
      <p className="muted">Lowest total is best.</p>

      <ul className="standings">
        {ranked.map((player) => (
          <li key={player.playerId}>
            <PlayerStandingRow
              player={player}
              maxPoints={maxPoints}
              isWinner={player.playerId === winnerId}
              onRejoin={rejoinApplies && player.isOut ? () => setRejoinTarget(player) : undefined}
              rejoinDisabled={rejoinBlocked}
            />
          </li>
        ))}
      </ul>

      {rejoinTarget && (
        <RejoinDialog
          gameId={gameId}
          player={rejoinTarget}
          rejoinScore={rejoinScore}
          onRejoined={(updated) => {
            onScoreboardChange(updated);
            setRejoinTarget(null);
          }}
          onClose={() => setRejoinTarget(null)}
        />
      )}
    </section>
  );
}