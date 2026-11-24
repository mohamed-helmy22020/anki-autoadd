import { splitStorageArgs } from './resolveStorageArgs.js';
import { RECENT_KEY } from './keys.js';
import { MAX_RECENT, normalizeRecentItem } from './recentNormalize.js';

export { MAX_RECENT };

export async function loadRecentWords(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const source = rest[0];
  const target = rest[1];
  try {
    const raw = await storage.get(RECENT_KEY);
    const parsed = JSON.parse(raw || '[]');
    if (!Array.isArray(parsed)) return [];
    const items = parsed.map(normalizeRecentItem).filter(Boolean);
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

export async function countRecentWords(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    const raw = await storage.get(RECENT_KEY);
    const parsed = JSON.parse(raw || '[]');
    if (!Array.isArray(parsed)) return 0;
    return parsed.map(normalizeRecentItem).filter(Boolean).length;
  } catch {
    return 0;
  }
}
