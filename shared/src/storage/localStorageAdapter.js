export function createLocalStorageAdapter(storage = globalThis.localStorage) {
  return {
    async get(key) {
      try {
        return storage?.getItem?.(key) ?? null;
      } catch {
        return null;
      }
    },
    async set(key, value) {
      try {
        storage?.setItem?.(key, String(value));
      } catch {
        // Storage can be unavailable (private mode); ignore.
      }
    },
    async remove(key) {
      try {
        storage?.removeItem?.(key);
      } catch {
        // Ignore storage failures.
      }
    },
  };
}
