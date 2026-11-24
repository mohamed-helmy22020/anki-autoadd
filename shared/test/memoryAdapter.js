export function createMemoryAdapter(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async set(key, value) {
      store.set(key, String(value));
    },
    async remove(key) {
      store.delete(key);
    },
  };
}
