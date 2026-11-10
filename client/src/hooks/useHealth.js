'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';

const INITIAL_HEALTH = { libretranslate: null, anki: null };

export function useHealth(initialHealth = null, intervalMs = 30000) {
  const [health, setHealth] = useState(initialHealth ?? INITIAL_HEALTH);

  useEffect(() => {
    if (initialHealth) setHealth(initialHealth);
  }, [initialHealth]);

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      try {
        const result = await api.health();
        if (!cancelled) setHealth(result);
      } catch {
        if (!cancelled) {
          setHealth({
            libretranslate: { ok: false, error: 'App server unreachable' },
            anki: { ok: false, error: 'App server unreachable' },
          });
        }
      }
    };

    check();
    const timer = setInterval(check, intervalMs);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [intervalMs]);

  return health;
}
