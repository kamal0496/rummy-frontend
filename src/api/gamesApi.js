import { request } from './client';

export const listGames = (signal) => request('/games', { signal });

export const getGame = (gameId, signal) => request(`/games/${gameId}`, { signal });

export const createGame = ({ name, maxPoints, playerNames }) =>
  request('/games', { method: 'POST', body: { name, maxPoints, playerNames } });

export const addPlayer = (gameId, name) =>
  request(`/games/${gameId}/players`, { method: 'POST', body: { name } });

export const getScoreboard = (gameId, signal) =>
  request(`/games/${gameId}/scoreboard`, { signal });

// scores: [{ playerId, score, roundStatus }]
export const submitRound = (gameId, scores) =>
  request(`/games/${gameId}/rounds`, { method: 'POST', body: { scores } });

export const rejoinPlayer = (gameId, playerId) =>
  request(`/games/${gameId}/players/${playerId}/rejoin`, { method: 'POST' });

// winnerPlayerId is optional: without it the backend picks the lowest total
export const completeGame = (gameId, winnerPlayerId) => {
  const query =
    winnerPlayerId != null ? `?winnerPlayerId=${encodeURIComponent(winnerPlayerId)}` : '';
  return request(`/games/${gameId}/complete${query}`, { method: 'POST' });
};

export const cancelGame = (gameId) =>
  request(`/games/${gameId}/cancel`, { method: 'POST' });

// round must be the current latest round; the backend refuses anything else
export const undoRound = (gameId, round) =>
  request(`/games/${gameId}/rounds/${round}`, { method: 'DELETE' });