import { useEffect, useState } from 'react';
import {
  loadSavedQueue,
  addSavedEntry,
  removeSavedEntry,
  updateSavedEntry,
  clearSavedQueue,
  saveSavedQueue,
} from '../lib/savedStore.js';
import { enqueuePendingItem } from '../lib/pendingStore.js';
import { addSavedNote } from '../lib/addSavedNote.js';
import { isSavedUpdateDuplicate } from '../lib/savedUpdateGuard.js';
export function useSavedQueue(notify, enqueuePending) {
  const [saved, setSaved] = useState([]);

  const refresh = async () => setSaved(await loadSavedQueue());

  const save = async (item) => {
    const result = await addSavedEntry(item);
    setSaved(result.list);
    notify?.(result.added ? 'Saved for later' : 'Already saved');
  };

  const remove = async (id) => {
    setSaved(await removeSavedEntry(id));
  };

  const update = async (id, patch) => {
    if (isSavedUpdateDuplicate(saved, id, patch)) {
      notify?.('Already saved');
      return saved;
    }
    const next = await updateSavedEntry(id, patch);
    setSaved(next);
    return next;
  };

  const clearAll = async () => {
    setSaved(await clearSavedQueue());
  };

  const addOneInternal = async (id, removeAfterQueue) => {
    const item = (await loadSavedQueue()).find((entry) => entry.id === id);
    if (!item) return;
    const result = await addSavedNote(item, enqueuePendingItem);
    if (result.outcome === 'added' || result.outcome === 'duplicate') {
      setSaved(await removeSavedEntry(id));
      notify?.(result.outcome === 'added' ? 'Added to Anki' : 'Already in Anki');
    } else if (result.outcome === 'queued') {
      if (removeAfterQueue) setSaved(await removeSavedEntry(id));
      notify?.('Queued for retry');
    } else {
      notify?.(result.error || 'Failed to add to Anki');
    }
  };

  const addOne = (id) => addOneInternal(id, false);
  const addOneAndDelete = (id) => addOneInternal(id, true);

  const addAll = async () => {
    const queue = await loadSavedQueue();
    const remaining = [];
    for (const item of queue) {
      const result = await addSavedNote(item, enqueuePendingItem);
      if (result.outcome !== 'added' && result.outcome !== 'duplicate') {
        remaining.push(item);
      }
    }
    await saveSavedQueue(remaining);
    setSaved(remaining);
    notify?.('Saved notes processed');
  };

  useEffect(() => {
    refresh();
  }, []);

  return { saved, save, remove, update, clearAll, addOne, addOneAndDelete, addAll, refresh };
}
