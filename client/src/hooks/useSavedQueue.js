'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { loadSaved, saveSaved, addSaved, removeSaved, updateSaved, clearSaved } from '../storage/saved.js';

export function useSavedQueue(notify) {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    setSaved(loadSaved());
  }, []);

  const refresh = () => setSaved(loadSaved());

  const save = (item) => {
    const exists = loadSaved().some(
      (entry) => entry.word === item.word && entry.translation === item.translation,
    );
    if (exists) {
      notify?.('Already saved');
      return;
    }
    const entry = { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
    const next = addSaved(entry);
    setSaved(next);
    notify?.('Saved for later');
  };

  const remove = (id) => {
    const next = removeSaved(id);
    setSaved(next);
  };

  const update = (id, patch) => {
    const next = updateSaved(id, patch);
    setSaved(next);
  };

  const clearAll = () => {
    const next = clearSaved();
    setSaved(next);
  };

  const addOne = async (id) => {
    const item = loadSaved().find((entry) => entry.id === id);
    if (!item) return;
    try {
      await api.addNote(item);
      notify?.('Added to Anki');
      const next = removeSaved(id);
      setSaved(next);
    } catch (error) {
      if (error?.status === 409) {
        const next = removeSaved(id);
        setSaved(next);
        notify?.('Already in Anki');
        return;
      }
      notify?.(error?.message || 'Failed to add to Anki');
    }
  };

  const addOneAndDelete = async (id) => {
    await addOne(id);
  };

  const addAll = async () => {
    const queue = loadSaved();
    const remaining = [];
    for (const item of queue) {
      try {
        await api.addNote(item);
      } catch (error) {
        if (error?.status !== 409) {
          remaining.push(item);
        }
      }
    }
    saveSaved(remaining);
    setSaved(remaining);
    notify?.('Saved notes processed');
  };

  return { saved, save, remove, update, clearAll, addOne, addOneAndDelete, addAll, refresh };
}
