'use client';

import { useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';

function serialize(health) {
  return JSON.stringify(health ?? null).replace(/</g, '\\u003c');
}

export function HealthBootstrap({ health }) {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <script
        dangerouslySetInnerHTML={{
          __html: `window.__INITIAL_HEALTH__ = ${serialize(health)}; window.dispatchEvent(new Event('initial-health'));`,
        }}
      />
    );
  });

  return null;
}
