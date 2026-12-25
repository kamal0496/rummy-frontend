import { Link } from 'react-router-dom';
import { useGames } from '../hooks/useGames';
import Skeleton from '../components/Skeleton';


export default function GamesListPage() {
  const { data: games, error, loading } = useGames();

  return (
    <section>
      <div className="page-header">
        <h1>Games</h1>
        <Link to="/games/new" className="button">
          New game
        </Link>
      </div>

      {loading && (
        <div className="game-list" aria-busy="true">
          <Skeleton height={84} />
          <Skeleton height={84} />
          <Skeleton height={84} />
        </div>
      )}
      {error && <p className="error">{error.message}</p>}
      {games && games.length === 0 && <p>No games yet.</p>}
      {games && games.length > 0 && (
        <ul className="plain-list">
          {games.map((game) => (
            <li key={game.id}>
              <Link to={`/games/${game.id}`}>{game.name}</Link> <small>{game.status}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}