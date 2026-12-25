import { GAME_STATUS } from './constants';

// Standings arrive sorted by total (lowest first). Active players get a rank and ties share one
// (1, 1, 3). Eliminated players get rank null: their totals are above every active player's anyway.
export function addRanks(standings) {
  let position = 0;
  let lastTotal = null;
  let lastRank = 0;

  return standings.map((player) => {
    if (player.isOut) return { ...player, rank: null };

    position += 1;
    if (player.totalScore !== lastTotal) {
      lastRank = position;
      lastTotal = player.totalScore;
    }
    return { ...player, rank: lastRank };
  });
}

// Fixed column order (by player id), so grid columns don't jump around as totals change
export function playersInSeatOrder(standings) {
  return [...standings].sort((a, b) => a.playerId - b.playerId);
}

// Share of the elimination limit used, from 0 to 1
export function limitUsed(total, maxPoints) {
  if (!maxPoints) return 0;
  return Math.min(total / maxPoints, 1);
}

export function limitLevel(fraction) {
  if (fraction >= 0.9) return 'danger';
  if (fraction >= 0.75) return 'warn';
  return 'ok';
}

// Score a rejoining player gets: highest active total + 1 (null if nobody is active)
export function rejoinScoreFor(standings) {
  const active = standings.filter((player) => !player.isOut);
  if (active.length === 0) return null;
  return Math.max(...active.map((player) => player.totalScore)) + 1;
}

// Active players sharing the lowest total: one entry normally, several when there's a tie
export function lowestActivePlayers(standings) {
  const active = standings.filter((player) => !player.isOut);
  if (active.length === 0) return [];
  const lowest = Math.min(...active.map((player) => player.totalScore));
  return active.filter((player) => player.totalScore === lowest);
}

// True while a game can still change, so refreshing it and keeping the screen on is worthwhile
export function isGameActive(scoreboard) {
  return (
    scoreboard != null &&
    (scoreboard.status === GAME_STATUS.STARTED || scoreboard.status === GAME_STATUS.IN_PROGRESS)
  );
}

// Why the latest round can't be undone right now, or null if it can
export function undoBlockedReason(scoreboard) {
  const { rounds, standings } = scoreboard;
  if (rounds.length === 0) return 'There are no rounds to undo.';

  const latest = rounds[rounds.length - 1];
  const playersWithEarlierRounds = new Set(
    rounds.slice(0, -1).flatMap((round) => round.scores.map((score) => score.playerId)),
  );

  for (const score of latest.scores) {
    const player = standings.find((p) => p.playerId === score.playerId);
    if (player && player.rejoinCount > 0 && !playersWithEarlierRounds.has(score.playerId)) {
      return `${player.playerName} rejoined after this round, so it can't be undone.`;
    }
  }
  return null;
}