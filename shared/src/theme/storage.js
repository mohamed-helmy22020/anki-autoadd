import { THEME_KEY } from './theme.js';
import { splitStorageArgs } from '../storage/resolveStorageArgs.js';

export async function loadTheme(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    return (await storage.get(THEME_KEY)) ?? null;
  } catch {
    return null;
  }
}

export async function storeTheme(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const theme = rest[0];
  try {
    await storage.set(THEME_KEY, theme);
  } catch {
    // Storage can be unavailable; theme still applies for this tab.
  }
}
