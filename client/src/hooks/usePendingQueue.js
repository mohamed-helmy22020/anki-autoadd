'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { loadPending, savePending, removePending, enqueuePending } from '../storage/pending.js';

export function usePendingQueue(health, notify) {
  const [pending, setPending] = useState([]);

  useEffect(() => {
    setPending(loadPending());
  }, []);

  const refresh = () => setPending(loadPending());

  const enqueue = (item) => {
    const entry = { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
    const next = enqueuePending(entry);
    setPending(next);
  };

  const remove = (id) => {
    const next = removePending(id);
    setPending(next);
  };

  const update = (id, patch) => {
    const list = loadPending();
    const next = list.map((item) => (item.id === id ? { ...item, ...patch } : item));
    savePending(next);
    setPending(next);
  };

  const process = async () => {
    const queue = loadPending();
    if (!queue.length) {
      setPending([]);
      return;
    }

    const remaining = [];
    for (const item of queue) {
      try {
        await api.addNote(item);
        notify?.('Queued note added to Anki');
      } catch (error) {
        if (error?.status === 409) {
          // Duplicate: drop from queue.
          continue;
        }
        remaining.push(item);
      }
    }

    savePending(remaining);
    setPending(remaining);
  };

  useEffect(() => {
    process();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (health?.anki?.ok || health?.libretranslate?.ok) {
      process();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [health?.anki?.ok]);

  return { pending, enqueue, process, refresh, remove, update };
}
