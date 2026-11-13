'use client';

import { useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { THEME_BOOTSTRAP } from '../../theme/bootstrap.js';

export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />;
  });

  return null;
}
