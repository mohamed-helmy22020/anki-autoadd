const DEFAULT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function createCache(ttlMs = DEFAULT_TTL_MS) {
  const entries = new Map();

  return {
    async get(key, factory) {
      const now = Date.now();
      const existing = entries.get(key);
      if (existing && existing.expires > now) {
        return existing.value;
      }

      const promise = Promise.resolve().then(factory);
      entries.set(key, { value: promise, expires: now + ttlMs });

      try {
        const value = await promise;
        entries.set(key, { value, expires: Date.now() + ttlMs });
        return value;
      } catch (error) {
        entries.delete(key);
        throw error;
      }
    },
  };
}
