import { splitStorageArgs } from './resolveStorageArgs.js';
import { EXTRAS_KEY } from './keys.js';
import { MAX_ENTRIES, normalizeExtra, inExtraPair } from './extrasNormalize.js';

export { MAX_ENTRIES };

export async function readAll(storage) {
  try {
    const raw = await storage.get(EXTRAS_KEY);
    const parsed = JSON.parse(raw || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeExtra).filter(Boolean);
  } catch {
    return [];
  }
}

export async function writeAll(storage, items) {
  try {
    await storage.set(EXTRAS_KEY, JSON.stringify(items.slice(0, MAX_ENTRIES)));
  } catch {
    // Ignore storage failures.
  }
}

export async function loadExtras(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const word = rest[0];
  const source = rest[1];
  const target = rest[2];
  if (!word) return [];
  return (await readAll(storage))
    .filter((item) => inExtraPair(item, word, source, target))
    .map((item) => item.text);
}

export async function countExtras(...args) {
  const { storage } = splitStorageArgs(args);
  return (await readAll(storage)).length;
}
