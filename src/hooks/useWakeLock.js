import { useEffect } from 'react';

export function useWakeLock(enabled) {
  useEffect(() => {
    if (!enabled || !('wakeLock' in navigator)) return undefined;

    let lock = null;
    let cancelled = false;

    async function acquire() {
      try {
        const sentinel = await navigator.wakeLock.request('screen');
        if (cancelled) {
          sentinel.release();
          return;
        }
        lock = sentinel;
      } catch {
        // denied (battery saver, insecure origin): the screen just sleeps as usual
      }
    }

    // The browser drops the lock when the tab is hidden, so ask again when it comes back
    function handleVisibility() {
      if (document.visibilityState === 'visible' && (!lock || lock.released)) acquire();
    }

    acquire();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      lock?.release();
    };
  }, [enabled]);
}