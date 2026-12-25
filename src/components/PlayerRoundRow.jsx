import { DEFAULT_ROUND_POINTS, ROUND_STATUS } from '../utils/constants';

const OPTIONS = [
  { status: ROUND_STATUS.WINNER, label: 'Winner' },
  { status: ROUND_STATUS.FIRST_DROP, label: `Drop ${DEFAULT_ROUND_POINTS.FIRST_DROP}` },
  { status: ROUND_STATUS.MIDDLE_DROP, label: `Mid ${DEFAULT_ROUND_POINTS.MIDDLE_DROP}` },
  { status: ROUND_STATUS.FULL_COUNT, label: `Full ${DEFAULT_ROUND_POINTS.FULL_COUNT}` },
  { status: ROUND_STATUS.PLAYED, label: 'Points' },
];

export default function PlayerRoundRow({ row, error, onStatusChange, onPointsChange }) {
  return (
    <fieldset className="round-row">
      <legend>{row.playerName}</legend>

      <div className="chip-group">
        {OPTIONS.map((option) => (
          <label
            key={option.status}
            className={`chip ${row.status === option.status ? 'chip-selected' : ''}`}
          >
            <input
              type="radio"
              name={`status-${row.playerId}`}
              checked={row.status === option.status}
              onChange={() => onStatusChange(row.playerId, option.status)}
            />
            {option.label}
          </label>
        ))}
      </div>

      {row.status === ROUND_STATUS.PLAYED && (
        <input
          type="number"
          inputMode="numeric"
          min="0"
          step="1"
          className="points-input"
          placeholder="Points"
          aria-label={`${row.playerName} points`}
          aria-invalid={Boolean(error)}
          value={row.points}
          autoFocus
          onChange={(event) => onPointsChange(row.playerId, event.target.value)}
        />
      )}

      {error && <p className="field-error">{error}</p>}
    </fieldset>
  );
}