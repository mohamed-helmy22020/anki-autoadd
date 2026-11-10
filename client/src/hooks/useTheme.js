'use client';

import { useEffect, useState } from 'react';
import {
  applyTheme,
  getInitialTheme,
  storeTheme,
  toggleTheme,
} from '../theme/index.js';

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = () => {
    const next = toggleTheme(theme);
    storeTheme(next);
    setTheme(next);
  };

  return { theme, toggle };
}
