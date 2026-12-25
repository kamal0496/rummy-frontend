export const NAME_MAX_LENGTH = 30; // matches VARCHAR(30) in the schema
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 12;

// rule is one of 'POINTS', '101', '201', 'CUSTOM'
export function resolveMaxPoints(rule, customPoints) {
  if (rule === 'POINTS') return null; // null = Points Rummy, no elimination
  if (rule === 'CUSTOM') return Number(customPoints);
  return Number(rule);
}

// Returns {} when valid. Otherwise any of: name, maxPoints, players (general), playerById ({ [id]: message })
export function validateGameForm({ name, rule, customPoints, players }) {
  const errors = {};

  const trimmedName = name.trim();
  if (!trimmedName) {
    errors.name = 'Enter a game name.';
  } else if (trimmedName.length > NAME_MAX_LENGTH) {
    errors.name = `Use at most ${NAME_MAX_LENGTH} characters.`;
  }

  if (rule === 'CUSTOM') {
    const points = Number(customPoints);
    if (!customPoints.trim() || !Number.isInteger(points) || points <= 0) {
      errors.maxPoints = 'Enter a whole number greater than 0.';
    }
  }

  const playerById = {};
  const seen = new Set();
  let filled = 0;
  for (const player of players) {
    const trimmed = player.name.trim();
    if (!trimmed) continue; // blank rows are simply ignored
    filled += 1;
    if (trimmed.length > NAME_MAX_LENGTH) {
      playerById[player.id] = `Use at most ${NAME_MAX_LENGTH} characters.`;
      continue;
    }
    const key = trimmed.toLowerCase();
    if (seen.has(key)) {
      playerById[player.id] = 'This name is already used.';
    } else {
      seen.add(key);
    }
  }
  if (Object.keys(playerById).length > 0) errors.playerById = playerById;
  if (filled < MIN_PLAYERS) errors.players = `Add at least ${MIN_PLAYERS} players.`;

  return errors;
}