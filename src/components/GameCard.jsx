import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { GAME_STATUS } from '../utils/constants';
import { formatDateTime, formatRules } from '../utils/formatters';

export default function GameCard({ game }) {
  return (
    <Link to={`/games/${game.id}`} className="card game-card">
      <div className="game-card-top">
        <h2 className="game-card-name">{game.name}</h2>
        <StatusBadge status={game.status} />
      </div>
      <p className="muted">
        {formatRules(game.maxPoints)} · Created {formatDateTime(game.createdAt)}
      </p>
      {game.status === GAME_STATUS.COMPLETED && game.winnerName && (
        <p className="game-card-winner">
          Winner: <strong>{game.winnerName}</strong>
        </p>
      )}
    </Link>
  );
}