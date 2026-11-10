'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import {
  applyTheme,
  getInitialTheme,
  storeTheme,
  toggleTheme,
} from '../theme/index.js';

export function useTheme() {
  const [theme, setTheme] = useState(() => (typeof window === 'undefined' ? 'light' : getInitialTheme()));
  const initialized = useRef(false);

  useLayoutEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      const initial = getInitialTheme();
      setTheme(initial);
      applyTheme(initial);
    } else {
      applyTheme(theme);
    }
  }, [theme]);

  const toggle = () => {
    const next = toggleTheme(theme);
    storeTheme(next);
    setTheme(next);
  };

  return { theme, toggle };
}
