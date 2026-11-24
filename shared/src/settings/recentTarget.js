const KEY = 'anki-autoadd.recentTarget.v1';

export const RECENT_TARGET_EVENT = 'anki-autoadd:recent-target-changed';

export function loadRecentTarget() {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function storeRecentTarget(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Ignore storage failures.
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(RECENT_TARGET_EVENT, { detail: value }));
  }
}
