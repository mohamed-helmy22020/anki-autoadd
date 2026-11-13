const KEY = 'anki-autoadd.pending.v1';

export function loadPending() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePending(list) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Ignore storage failures.
  }
}

export function enqueuePending(item) {
  const existing = loadPending();
  const duplicate = existing.some(
    (entry) => entry.word === item.word && entry.translation === item.translation,
  );
  if (duplicate) return existing;
  const next = [...existing, item];
  savePending(next);
  return next;
}

export function removePending(id) {
  const next = loadPending().filter((item) => item.id !== id);
  savePending(next);
  return next;
}
