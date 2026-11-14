const RECENT_KEY = 'anki-autoadd.recent.v1';
const MAX_RECENT = 8;
export const RECENT_CLEARED_EVENT = 'anki-autoadd:recent-cleared';

function normalize(item) {
  if (typeof item === 'string') {
    return { word: item, source: null, target: null };
  }
  if (item && typeof item.word === 'string') {
    return {
      word: item.word,
      source: item.source ?? null,
      target: item.target ?? null,
    };
  }
  return null;
}

export function loadRecentWords(source, target) {
  const storage = globalThis.localStorage;
  if (!storage) return [];
  try {
    const raw = storage.getItem(RECENT_KEY);
    const parsed = JSON.parse(raw || '[]');
    if (!Array.isArray(parsed)) return [];
    const items = parsed.map(normalize).filter(Boolean);
    if (source && target) {
      return items
        .filter((item) => item.source === source && item.target === target)
        .map((item) => item.word);
    }
    return items.map((item) => item.word);
  } catch {
    return [];
  }
}

export function countRecentWords() {
  if (typeof globalThis.localStorage === 'undefined') return 0;
  try {
    const parsed = JSON.parse(globalThis.localStorage.getItem(RECENT_KEY) || '[]');
    if (!Array.isArray(parsed)) return 0;
    return parsed.map(normalize).filter(Boolean).length;
  } catch {
    return 0;
  }
}

export function clearRecentWords() {
  try {
    globalThis.localStorage?.removeItem(RECENT_KEY);
  } catch {
    // Ignore storage failures.
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(RECENT_CLEARED_EVENT));
  }
}

export function addRecentWord(word, source, target) {
  const trimmed = String(word ?? '').trim();
  if (!trimmed) return;

  const entry = { word: trimmed, source: source ?? null, target: target ?? null };

  const storage = globalThis.localStorage;
  let list = [];
  if (!storage) return;
  try {
    const raw = storage.getItem(RECENT_KEY);
    const parsed = JSON.parse(raw || '[]');
    if (Array.isArray(parsed)) {
      list = parsed.map(normalize).filter(Boolean);
    }
  } catch {
    // Ignore parse failures.
  }

  const filtered = list.filter(
    (item) =>
      !(
        item.word.toLowerCase() === trimmed.toLowerCase() &&
        item.source === entry.source &&
        item.target === entry.target
      ),
  );

  const next = [entry, ...filtered].slice(0, MAX_RECENT);

  try {
    storage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures.
  }
}