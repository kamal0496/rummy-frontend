export function formatRules(maxPoints) {
  return maxPoints == null ? 'Points Rummy' : `Pool ${maxPoints}`;
}

export function formatDateTime(iso) {
  if (!iso) return '';
  // The backend sends microseconds (.123456); trim to milliseconds so every browser parses it
  const safe = iso.replace(/(\.\d{3})\d+/, '$1');
  return new Date(safe).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}