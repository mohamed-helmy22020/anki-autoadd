'use client';

import { MoonIcon, SunIcon } from '../ui/icons/index.js';

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={onToggle}
      title={label}
      aria-label={label}
      aria-pressed={isDark}
    >
      {isDark ? <SunIcon className="icon" /> : <MoonIcon className="icon" />}
    </button>
  );
}
