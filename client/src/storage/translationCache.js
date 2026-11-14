const CACHE_KEY = 'anki-autoadd.translationCache.v1';
const TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 500;

function readCache() {
  const storage = globalThis.localStorage;
  if (!storage) return {};

  try {
    const raw = storage.getItem(CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeCache(cache) {
  const storage = globalThis.localStorage;
  if (!storage) return;

  try {
    storage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Storage can be unavailable; caching is best-effort.
  }
}

export function translationCacheKey(parts) {
  return JSON.stringify(parts);
}

export function getCachedTranslation(key) {
  const cache = readCache();
  const entry = cache[key];

  if (!entry || typeof entry.expires !== 'number' || entry.expires <= Date.now()) {
    if (entry) {
      delete cache[key];
      writeCache(cache);
    }
    return null;
  }

  return entry.value ?? null;
}

export function setCachedTranslation(key, value) {
  const cache = readCache();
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

  writeCache(cache);
}


export function clearTranslationCache() {
  if (typeof globalThis.localStorage === 'undefined') return;
  try {
    globalThis.localStorage.removeItem(CACHE_KEY);
  } catch {
    // Ignore storage failures.
  }
}

export function countCachedTranslations() {
  const cache = readCache();
  const now = Date.now();
  let changed = false;
  for (const key of Object.keys(cache)) {
    if (!cache[key] || typeof cache[key].expires !== 'number' || cache[key].expires <= now) {
      delete cache[key];
      changed = true;
    }
  }
  if (changed) {
    const storage = globalThis.localStorage;
    if (storage) {
      try {
        storage.setItem(CACHE_KEY, JSON.stringify(cache));
      } catch {
        // Ignore storage failures.
      }
    }
  }
  return Object.keys(cache).length;
}
