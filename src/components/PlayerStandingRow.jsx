import { limitLevel, limitUsed } from '../utils/scoreboard';

export default function PlayerStandingRow({
  player,
  maxPoints,
  isWinner,
  onRejoin, // only passed when rejoin applies to this player
  rejoinDisabled = false,
}) {
  const { rank, playerName, totalScore, isOut, rejoinCount } = player;
  const fraction = limitUsed(totalScore, maxPoints);

  const classes = ['card', 'standing'];
  if (isOut) classes.push('standing-out');
  if (isWinner) classes.push('standing-winner');

  return (
    <div className={classes.join(' ')}>
      <div className="standing-rank" aria-label={rank ? `Rank ${rank}` : 'Eliminated'}>
        {rank ?? '–'}
      </div>

      <div className="standing-main">
        <div className="standing-name-row">
          <span className="standing-name">{playerName}</span>
          {isWinner && <span className="badge badge-completed">Winner</span>}
          {isOut && <span className="badge badge-cancelled">OUT</span>}
          {rejoinCount > 0 && <span className="badge">Rejoined {rejoinCount}×</span>}
        </div>

        {maxPoints != null && (
          <div className="limit">
            <div
              className="limit-track"
              role="progressbar"
              aria-label={`${playerName}: points toward the ${maxPoints} limit`}
              aria-valuemin={0}
              aria-valuemax={maxPoints}
              aria-valuenow={Math.min(totalScore, maxPoints)}
            >
              <div
                className={`limit-fill limit-${limitLevel(fraction)}`}
                style={{ width: `${fraction * 100}%` }}
              />
            </div>
            <span className="muted">
              {isOut ? `Limit of ${maxPoints} reached` : `${maxPoints - totalScore} points left`}
            </span>
          </div>
        )}

        {onRejoin && (
          <div className="rejoin-row">
            <button
              type="button"
              className="button button-secondary button-small"
              disabled={rejoinDisabled}
              onClick={onRejoin}
            >
              Rejoin
            </button>
            {rejoinDisabled && <span className="muted">Rejoin would reach the limit.</span>}
          </div>
        )}
      </div>

      <div className="standing-total">{totalScore}</div>
    </div>
  );
}