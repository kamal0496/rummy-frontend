import { useCallback } from 'react';
import { getScoreboard } from '../api/gamesApi';
import { useAsyncData } from './useAsyncData';

export function useScoreboard(gameId, { pollMs = 0 } = {}) {
  const fetcher = useCallback((signal) => getScoreboard(gameId, signal), [gameId]);
  return useAsyncData(fetcher, { pollMs });
}