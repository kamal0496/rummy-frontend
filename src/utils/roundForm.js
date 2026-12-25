import { DEFAULT_ROUND_POINTS, ROUND_STATUS } from './constants';

// One editable row per active player. status null = nothing chosen yet.
export function createRows(players) {
  return players.map((player) => ({
    playerId: player.playerId,
    playerName: player.playerName,
    status: null,
    points: '', // only used when status is PLAYED
  }));
}

// Picking WINNER for one player takes the crown away from whoever had it
export function withStatus(rows, playerId, status) {
  return rows.map((row) => {
    if (row.playerId === playerId) return { ...row, status };
    if (status === ROUND_STATUS.WINNER && row.status === ROUND_STATUS.WINNER) {
      return { ...row, status: null };
    }
    return row;
  });
}

export function withPoints(rows, playerId, points) {
  return rows.map((row) => (row.playerId === playerId ? { ...row, points } : row));
}

export function scoreFor(row) {
  return row.status === ROUND_STATUS.PLAYED ? Number(row.points) : DEFAULT_ROUND_POINTS[row.status];
}

// Returns {} when valid, otherwise { byPlayer: { [playerId]: message }, general: message }
export function validateRound(rows) {
  const errors = {};
  const byPlayer = {};

  for (const row of rows) {
    if (!row.status) {
      byPlayer[row.playerId] = 'Choose a result.';
    } else if (row.status === ROUND_STATUS.PLAYED) {
      const points = Number(row.points);
      if (row.points.trim() === '' || !Number.isInteger(points) || points < 0) {
        byPlayer[row.playerId] = 'Enter points (0 or more).';
      }
    }
  }
  if (Object.keys(byPlayer).length > 0) errors.byPlayer = byPlayer;

  const winners = rows.filter((row) => row.status === ROUND_STATUS.WINNER).length;
  if (winners !== 1) errors.general = 'Pick exactly one winner.';

  return errors;
}

// Shape the backend expects: [{ playerId, score, roundStatus }]
export function buildPayload(rows) {
  return rows.map((row) => ({
    playerId: row.playerId,
    score: scoreFor(row),
    roundStatus: row.status,
  }));
}