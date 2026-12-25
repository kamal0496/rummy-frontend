import { listGames } from '../api/gamesApi';
import { useAsyncData } from './useAsyncData';

export function useGames() {
  // listGames is a module-level function, so its identity is already stable
  return useAsyncData(listGames);
}