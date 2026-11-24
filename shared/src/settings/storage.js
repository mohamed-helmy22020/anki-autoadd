import { FALLBACK_SETTINGS } from './defaults.js';
import { splitStorageArgs } from '../storage/resolveStorageArgs.js';
import { SETTINGS_KEY } from '../storage/keys.js';


export async function loadStoredSettings(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    const raw = await storage.get(SETTINGS_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;

    return { ...FALLBACK_SETTINGS, ...parsed };
  } catch {
    return null;
  }
}

export async function storeSettings(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const settings = rest[0];
  try {
    await storage.set(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable (private mode); settings still work for this tab.
  }
}
