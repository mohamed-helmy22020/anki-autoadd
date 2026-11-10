import { loadTheme } from './storage.js';
import { THEME_COLORS, resolveTheme } from './theme.js';

export function systemTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  return resolveTheme(loadTheme(), systemTheme());
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
}
