import { useEffect, useState } from 'react';
import { loadPendingQueue, savePendingQueue, removePendingItem, updatePendingItemById, enqueuePendingItem } from '../lib/pendingStore.js';
export function usePendingQueue(health, notify) {
  const [pending, setPending] = useState([]);

  const refresh = async () => setPending(await loadPendingQueue());

  const enqueue = async (item) => {
    const result = await enqueuePendingItem(item);
    setPending(result.list);
    if (!result.added) notify?.('Already queued');
    return result.added;
  };

  const remove = async (id) => {
    setPending(await removePendingItem(id));
  };

  const update = async (id, patch) => {
    const result = await updatePendingItemById(id, patch);
    setPending(result.list);
    return result.ok;
  };

  const retryOne = async (id) => {
    const item = (await loadPendingQueue()).find((entry) => entry.id === id);
    if (!item) return;
    try {
      const response = await chrome.runtime.sendMessage({ type: 'add-note', payload: item });
      if (response?.ok || response?.status === 409) {
        setPending(await removePendingItem(id));
      }
    } catch {
      // Keep item queued on failure.
    }
  };

  const process = async () => {
    const queue = await loadPendingQueue();
    if (!queue.length) {
      setPending([]);
      return;
    }

    const remaining = [];
    for (const item of queue) {
      try {
        const response = await chrome.runtime.sendMessage({ type: 'add-note', payload: item });
        if (response?.ok) {
          notify?.('Queued note added to Anki');
        } else if (response?.status === 409) {
          // Duplicate: drop from queue.
        } else {
          remaining.push(item);
        }
      } catch {
        remaining.push(item);
      }
    }

    await savePendingQueue(remaining);
    setPending(remaining);
  };

  useEffect(() => {
    (async () => {
      await refresh();
      await process();
    })();
  }, []);

  useEffect(() => {
    if (health?.anki?.ok) {
      process();
    }
  }, [health?.anki?.ok]);

  return { pending, enqueue, process, refresh, remove, update, retryOne };
}
