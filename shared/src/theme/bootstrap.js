import { THEME_KEY } from './theme.js';

export const THEME_BOOTSTRAP = `(() => {
  try {
    const stored = localStorage.getItem('${THEME_KEY}');
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = stored === 'light' || stored === 'dark' ? stored : system;
  } catch {
    document.documentElement.dataset.theme = 'light';
  }
})();`;