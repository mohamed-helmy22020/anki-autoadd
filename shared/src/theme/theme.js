
export { THEME_KEY } from '../storage/keys.js';

export const THEME_COLORS = {
  light: '#f6f4ef',
  dark: '#0d1017',
};

export function resolveTheme(stored, system) {
  if (stored === 'light' || stored === 'dark') return stored;
  return system === 'dark' ? 'dark' : 'light';
}

export function toggleTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark';
}
