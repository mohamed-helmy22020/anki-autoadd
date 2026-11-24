import { splitStorageArgs } from './resolveStorageArgs.js';
import { TRANSLATION_CACHE_KEY as CACHE_KEY } from './keys.js';
import { readCache, writeCache } from './translationCacheRead.js';

const TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 500;

export async function setCachedTranslation(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const key = rest[0];
  const value = rest[1];
  const cache = await readCache(storage);
  const keys = Object.keys(cache);

  if (keys.length >= MAX_ENTRIES) {
    let oldestKey = keys[0];
    for (const candidate of keys) {
      if ((cache[candidate]?.savedAt ?? 0) < (cache[oldestKey]?.savedAt ?? 0)) {
        oldestKey = candidate;
      }
    }
    delete cache[oldestKey];
  }

  cache[key] = {
    value,
    expires: Date.now() + TTL_MS,
    savedAt: Date.now(),
  };

  await writeCache(storage, cache);
}

export async function clearTranslationCache(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    await storage.remove(CACHE_KEY);
  } catch {
    // Ignore storage failures.
  }
}
