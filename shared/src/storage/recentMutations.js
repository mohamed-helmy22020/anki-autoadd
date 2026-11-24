import { splitStorageArgs } from './resolveStorageArgs.js';
import { RECENT_KEY } from './keys.js';
import { MAX_RECENT, normalizeRecentItem } from './recentNormalize.js';

export async function clearRecentWords(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    await storage.remove(RECENT_KEY);
  } catch {
    // Ignore storage failures.
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('anki-autoadd:recent-cleared'));
  }
}

export async function addRecentWord(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const word = rest[0];
  const source = rest[1];
  const target = rest[2];

  const trimmed = String(word ?? '').trim();
  if (!trimmed) return;

  const entry = { word: trimmed, source: source ?? null, target: target ?? null };

  let list = [];
  try {
    const raw = await storage.get(RECENT_KEY);
    const parsed = JSON.parse(raw || '[]');
    if (Array.isArray(parsed)) {
      list = parsed.map(normalizeRecentItem).filter(Boolean);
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
    await storage.set(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures.
  }
}
