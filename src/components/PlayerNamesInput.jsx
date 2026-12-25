import { NAME_MAX_LENGTH } from '../utils/gameForm';

export default function PlayerNamesInput({
  players,
  errorsById = {},
  generalError,
  minPlayers,
  maxPlayers,
  focusId,
  onChange,
  onAdd,
  onRemove,
}) {
  return (
    <fieldset className="field">
      <legend>Players</legend>

      <ul className="player-inputs">
        {players.map((player, index) => (
          <li key={player.id}>
            <div className="player-row">
              <input
                type="text"
                value={player.name}
                maxLength={NAME_MAX_LENGTH}
                placeholder={`Player ${index + 1}`}
                aria-label={`Player ${index + 1} name`}
                aria-invalid={Boolean(errorsById[player.id])}
                autoFocus={player.id === focusId}
                onChange={(event) => onChange(player.id, event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter') return;
                  event.preventDefault(); // Enter must not submit the whole form
                  const isLast = index === players.length - 1;
                  if (isLast && player.name.trim() && players.length < maxPlayers) onAdd();
                }}
              />
              <button
                type="button"
                className="icon-button"
                aria-label={`Remove player ${index + 1}`}
                disabled={players.length <= minPlayers}
                onClick={() => onRemove(player.id)}
              >
                ✕
              </button>
            </div>
            {errorsById[player.id] && <p className="field-error">{errorsById[player.id]}</p>}
          </li>
        ))}
      </ul>

      {generalError && <p className="field-error">{generalError}</p>}

      <button
        type="button"
        className="button button-secondary"
        disabled={players.length >= maxPlayers}
        onClick={onAdd}
      >
        + Add player
      </button>
    </fieldset>
  );
}
