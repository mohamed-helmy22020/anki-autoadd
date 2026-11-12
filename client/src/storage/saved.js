const KEY = 'anki-autoadd.saved.v1';

export function loadSaved() {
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

export function saveSaved(list) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Ignore storage failures.
  }
}

export function addSaved(item) {
  const entry = { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
  const next = [entry, ...loadSaved()];
  saveSaved(next);
  return next;
}

export function removeSaved(id) {
  const next = loadSaved().filter((item) => item.id !== id);
  saveSaved(next);
  return next;
}

export function updateSaved(id, patch) {
  const next = loadSaved().map((item) => (item.id === id ? { ...item, ...patch } : item));
  saveSaved(next);
  return next;
}

export function clearSaved() {
  saveSaved([]);
  return [];
}
