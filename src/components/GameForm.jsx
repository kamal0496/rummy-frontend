import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createGame } from '../api/gamesApi';
import ErrorMessage from './ErrorMessage';
import PlayerNamesInput from './PlayerNamesInput';
import RulesSelector from './RulesSelector';
import {
  MAX_PLAYERS,
  MIN_PLAYERS,
  NAME_MAX_LENGTH,
  resolveMaxPoints,
  validateGameForm,
} from '../utils/gameForm';

export default function GameForm() {
  const navigate = useNavigate();

  // Stable ids for player rows, so React keeps the right input when a row is removed
  const nextPlayerId = useRef(MIN_PLAYERS);

  const [name, setName] = useState('');
  const [rule, setRule] = useState('POINTS');
  const [customPoints, setCustomPoints] = useState('');
  const [players, setPlayers] = useState(() =>
    Array.from({ length: MIN_PLAYERS }, (_, index) => ({ id: index, name: '' })),
  );
  const [focusId, setFocusId] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function addPlayer() {
    if (players.length >= MAX_PLAYERS) return;
    const id = nextPlayerId.current++;
    setPlayers([...players, { id, name: '' }]);
    setFocusId(id); // the new input grabs focus
  }

  function updatePlayer(id, value) {
    setPlayers(players.map((p) => (p.id === id ? { ...p, name: value } : p)));
  }

  function removePlayer(id) {
    if (players.length <= MIN_PLAYERS) return;
    setPlayers(players.filter((p) => p.id !== id));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const found = validateGameForm({ name, rule, customPoints, players });
    setErrors(found);
    setServerError(null);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      const game = await createGame({
        name: name.trim(),
        maxPoints: resolveMaxPoints(rule, customPoints),
        playerNames: players.map((p) => p.name.trim()).filter(Boolean),
      });
      navigate(`/games/${game.id}`);
    } catch (err) {
      setServerError(err);
      setSubmitting(false);
    }
  }

  const serverFields = serverError?.fieldErrors ?? {};
  const nameError = errors.name ?? serverFields.name;
  const maxPointsError = errors.maxPoints ?? serverFields.maxPoints;
  // Server field errors without an input of their own (for example playerNames[0]) go in the alert
  const otherServerErrors = Object.entries(serverFields)
    .filter(([key]) => key !== 'name' && key !== 'maxPoints')
    .map(([, message]) => message);

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="game-name">Game name</label>
        <input
          id="game-name"
          type="text"
          value={name}
          maxLength={NAME_MAX_LENGTH}
          placeholder="Friday night pool"
          aria-invalid={Boolean(nameError)}
          onChange={(event) => setName(event.target.value)}
        />
        {nameError && <p className="field-error">{nameError}</p>}
      </div>

      <RulesSelector
        rule={rule}
        customPoints={customPoints}
        error={maxPointsError}
        onRuleChange={setRule}
        onCustomPointsChange={setCustomPoints}
      />

      <PlayerNamesInput
        players={players}
        errorsById={errors.playerById}
        generalError={errors.players}
        minPlayers={MIN_PLAYERS}
        maxPlayers={MAX_PLAYERS}
        focusId={focusId}
        onChange={updatePlayer}
        onAdd={addPlayer}
        onRemove={removePlayer}
      />

      <ErrorMessage error={serverError} details={otherServerErrors} />

      <div className="form-actions">
        <Link to="/" className="button button-secondary">
          Cancel
        </Link>
        <button type="submit" className="button" disabled={submitting}>
          {submitting ? 'Creating...' : 'Create game'}
        </button>
      </div>
    </form>
  );
}