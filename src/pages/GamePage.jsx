import { Link, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import GameActions from '../components/GameActions';
import GameHeader from '../components/GameHeader';
import RoundsGrid from '../components/RoundsGrid';
import Skeleton from '../components/Skeleton';
import StandingsList from '../components/StandingsList';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScoreboard } from '../hooks/useScoreboard';
import { useWakeLock } from '../hooks/useWakeLock';
import { isGameActive } from '../utils/scoreboard';

const POLL_INTERVAL_MS = 5000;

export default function GamePage() {
  const { gameId } = useParams();
  // key={gameId} remounts the view when the URL switches to another game
  return <GameView key={gameId} gameId={gameId} />;
}

function GameView({ gameId }) {
  const { data: scoreboard, error, loading, reload, setData } = useScoreboard(gameId, {
    pollMs: POLL_INTERVAL_MS,
    shouldPoll: isGameActive, // completed and cancelled games never change, so they stop polling
  });

  useDocumentTitle(scoreboard?.gameName);
  useWakeLock(isGameActive(scoreboard));

  if (loading) return <GamePageSkeleton />;

  if (!scoreboard) {
    const notFound = error?.status === 404;
    return (
      <section>
        <Link to="/" className="back-link">
          ← All games
        </Link>
        {notFound ? (
          <div className="card empty-state">
            <p>This game doesn't exist.</p>
            <Link to="/" className="button">
              Back to games
            </Link>
          </div>
        ) : (
          <ErrorMessage error={error} onRetry={reload} />
        )}
      </section>
    );
  }

  return (
    <section className="game-page">
      <GameHeader scoreboard={scoreboard} />
      <GameActions scoreboard={scoreboard} onScoreboardChange={setData} onReload={reload} />
      <ErrorMessage error={error} onRetry={reload} />
      <StandingsList scoreboard={scoreboard} onScoreboardChange={setData} />
      <RoundsGrid rounds={scoreboard.rounds} standings={scoreboard.standings} />
    </section>
  );
}

function GamePageSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading game">
      <Skeleton height={28} width="60%" />
      <div className="skeleton-stack">
        <Skeleton height={72} />
        <Skeleton height={72} />
        <Skeleton height={72} />
      </div>
    </section>
  );
}