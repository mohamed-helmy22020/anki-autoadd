'use client';

import { useLayoutEffect, useState } from 'react';
import {
  applyTheme,
  getInitialTheme,
  storeTheme,
  toggleTheme,
} from '../theme/index.js';

export function useTheme() {
  const [theme, setTheme] = useState('light');

  useLayoutEffect(() => {
    const initial = getInitialTheme();
    setTheme(initial);
    applyTheme(initial);
  }, []);

  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = () => {
    const next = toggleTheme(theme);
    storeTheme(next);
    setTheme(next);
  };

  return { theme, toggle };
}
