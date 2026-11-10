import { THEME_KEY } from './theme.js';

export function loadTheme() {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this tab.
  }
}
