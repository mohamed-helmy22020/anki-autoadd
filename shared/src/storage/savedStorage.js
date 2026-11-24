import { splitStorageArgs } from './resolveStorageArgs.js';
import { SAVED_KEY } from './keys.js';

export async function loadSaved(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    const raw = await storage.get(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveSaved(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const list = rest[0];
  try {
    await storage.set(SAVED_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage failures.
  }
}
