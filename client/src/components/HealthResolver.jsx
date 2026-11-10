'use client';

import { use, useEffect } from 'react';

export function HealthResolver({ promise, onResolve }) {
  const health = use(promise);

  useEffect(() => {
    if (health) onResolve(health);
  }, [health, onResolve]);

  return null;
}
