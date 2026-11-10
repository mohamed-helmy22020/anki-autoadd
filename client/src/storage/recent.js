const RECENT_KEY = 'anki-autoadd.recent.v1';
const MAX_RECENT = 8;

export function loadRecentWords() {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((word) => typeof word === 'string') : [];
  } catch {
    return [];
  }
}

export function addRecentWord(word) {
  const trimmed = String(word ?? '').trim();
  if (!trimmed) return;

  const next = [
    trimmed,
    ...loadRecentWords().filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
  ].slice(0, MAX_RECENT);

  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures.
  }
}
