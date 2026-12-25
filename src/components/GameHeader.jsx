import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { GAME_STATUS } from '../utils/constants';
import { formatRules } from '../utils/formatters';

export default function GameHeader({ scoreboard }) {
  const { gameName, status, maxPoints, latestRound, winnerId, standings } = scoreboard;
  const winner = standings.find((player) => player.playerId === winnerId);

  const roundsText =
    latestRound === 0
      ? 'No rounds yet'
      : `${latestRound} round${latestRound === 1 ? '' : 's'} played`;

  return (
    <header className="game-header">
      <Link to="/" className="back-link">
        ← All games
      </Link>

      <div className="game-header-top">
        <h1>{gameName}</h1>
        <StatusBadge status={status} />
      </div>
      <p className="muted">
        {formatRules(maxPoints)} · {roundsText}
      </p>

      {status === GAME_STATUS.COMPLETED && winner && (
        <div className="banner banner-success">
          🏆 Winner: <strong>{winner.playerName}</strong>
        </div>
      )}
      {status === GAME_STATUS.CANCELLED && <div className="banner">This game was cancelled.</div>}
    </header>
  );
}