'use client';

import { MoonIcon, SunIcon } from '../ui/icons/index.js';

export function ThemeToggle({ onToggle }) {
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={onToggle}
      title="Toggle theme"
      aria-label="Toggle theme"
    >
      <MoonIcon className="icon theme-icon-moon" />
      <SunIcon className="icon theme-icon-sun" />
    </button>
  );
}
