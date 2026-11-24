const KEY = 'anki-autoadd.recentSource.v1';

export const RECENT_SOURCE_EVENT = 'anki-autoadd:recent-source-changed';

export function loadRecentSource() {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function storeRecentSource(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Ignore storage failures.
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(RECENT_SOURCE_EVENT, { detail: value }));
  }
}
