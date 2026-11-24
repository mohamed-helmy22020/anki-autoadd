import { splitStorageArgs } from './resolveStorageArgs.js';
import { TRANSLATION_CACHE_KEY as CACHE_KEY } from './keys.js';

async function readCache(storage) {
  try {
    const raw = await storage.get(CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function writeCache(storage, cache) {
  try {
    await storage.set(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Caching is best-effort.
  }
}

export { readCache, writeCache, CACHE_KEY };

export async function getCachedTranslation(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const key = rest[0];
  const cache = await readCache(storage);
  const entry = cache[key];

  if (!entry || typeof entry.expires !== 'number' || entry.expires <= Date.now()) {
    if (entry) {
      delete cache[key];
      await writeCache(storage, cache);
    }
    return null;
  }

  return entry.value ?? null;
}

export async function countCachedTranslations(...args) {
  const { storage } = splitStorageArgs(args);
  const cache = await readCache(storage);
  const now = Date.now();
  let changed = false;
  for (const key of Object.keys(cache)) {
    if (!cache[key] || typeof cache[key].expires !== 'number' || cache[key].expires <= now) {
      delete cache[key];
      changed = true;
    }
  }
  if (changed) {
    await writeCache(storage, cache);
  }
  return Object.keys(cache).length;
}
