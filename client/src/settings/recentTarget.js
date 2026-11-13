const KEY = 'anki-autoadd.recentTarget.v1';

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
}
