import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} · Rummy Scoreboard` : 'Rummy Scoreboard';
    return () => {
      document.title = previous;
    };
  }, [title]);
}