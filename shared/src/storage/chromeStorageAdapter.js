export function createChromeStorageAdapter(area = globalThis.chrome?.storage?.local) {
  return {
    async get(key) {
      if (!area) return null;
      try {
        const result = await area.get(key);
        return result?.[key] ?? null;
      } catch {
        return null;
      }
    },
    async set(key, value) {
      if (!area) return;
      try {
        await area.set({ [key]: value });
      } catch {
        // Ignore storage failures.
      }
    },
    async remove(key) {
      if (!area) return;
      try {
        await area.remove(key);
      } catch {
        // Ignore storage failures.
      }
    },
  };
}
