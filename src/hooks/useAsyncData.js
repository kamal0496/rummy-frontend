import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs `fetcher(signal)` on mount and whenever `fetcher` changes.
 * `fetcher` MUST be stable (wrap it in useCallback), otherwise it refetches every render.
 *
 * Options:
 *   pollMs      refresh every N ms (0 = never)
 *   shouldPoll  optional (data) => boolean, checked before each background refresh
 */
export function useAsyncData(fetcher, { pollMs = 0, shouldPoll } = {}) {
  const [data, setDataState] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  // Counts requests and writes. A response is applied only if nothing newer started after it.
  const seq = useRef(0);

  // Latest values for the polling timer, so the timer doesn't restart on every render
  const latest = useRef({ data: null, shouldPoll });
  useEffect(() => {
    latest.current = { data, shouldPoll };
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      const mySeq = ++seq.current;
      try {
        const result = await fetcher(controller.signal);
        if (mySeq !== seq.current) return; // a newer request or a write superseded this one
        setDataState(result);
        setError(null);
      } catch (err) {
        if (err.name === 'AbortError' || mySeq !== seq.current) return;
        setError(err); // keeps the last good data on screen
      } finally {
        if (mySeq === seq.current) setLoading(false);
      }
    }

    // Background refresh: skipped while the tab is hidden or the data no longer needs refreshing
    function refreshIfNeeded() {
      if (document.visibilityState !== 'visible') return;
      const { data: current, shouldPoll: check } = latest.current;
      if (check && !check(current)) return;
      load();
    }

    load();

    let intervalId = null;
    if (pollMs > 0) {
      intervalId = setInterval(refreshIfNeeded, pollMs);
      // Coming back to the tab refreshes immediately instead of waiting for the next tick
      document.addEventListener('visibilitychange', refreshIfNeeded);
    }

    return () => {
      controller.abort();
      if (intervalId) clearInterval(intervalId);
      document.removeEventListener('visibilitychange', refreshIfNeeded);
    };
  }, [fetcher, pollMs, reloadKey]);

  // For writes: put the server's response straight into the page and drop older in-flight responses
  const setData = useCallback((value) => {
    seq.current += 1;
    setDataState(value);
    setError(null);
    setLoading(false);
  }, []);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, error, loading, reload, setData };
}