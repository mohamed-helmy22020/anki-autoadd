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
    const list = loadPending();
    const duplicate = list.some(
      (entry) => entry.word === item.word && entry.translation === item.translation,
    );
    if (duplicate) {
      notify?.('Already queued');
      return false;
    }
    const entry = { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
    const next = enqueuePending(entry);
    setPending(next);
    return true;
  };

  const remove = (id) => {
    const next = removePending(id);
    setPending(next);
  };

  const update = (id, patch) => {
    const list = loadPending();
    const current = list.find((item) => item.id === id);
    if (!current) return false;
    const nextWord = patch.word ?? current.word;
    const nextTranslation = patch.translation ?? current.translation;
    const duplicate = list.some(
      (entry) => entry.id !== id && entry.word === nextWord && entry.translation === nextTranslation,
    );
    if (duplicate) {
      notify?.('Already queued');
      return false;
    }
    const next = list.map((item) => (item.id === id ? { ...item, ...patch } : item));
    savePending(next);
    setPending(next);
    return true;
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
