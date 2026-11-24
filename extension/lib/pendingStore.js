import { createChromeStorageAdapter } from 'shared/storage';
import { loadPending, savePending } from 'shared/storage';
import { enqueuePendingTransition, removePendingById, updatePendingItem } from 'shared/queue';

const storage = createChromeStorageAdapter();

export async function loadPendingQueue() {
  return loadPending(storage);
}

export async function savePendingQueue(list) {
  await savePending(storage, list);
}

export async function enqueuePendingItem(item) {
  const current = await loadPending(storage);
  const entry = item.id ? item : { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
  const duplicate = current.some((existing) => existing.word === entry.word && existing.translation === entry.translation);
  if (duplicate) return { list: current, added: false };
  const next = enqueuePendingTransition(current, entry);
  await savePending(storage, next);
  return { list: next, added: true };
}

export async function removePendingItem(id) {
  const current = await loadPending(storage);
  const next = removePendingById(current, id);
  await savePending(storage, next);
  return next;
}

export async function updatePendingItemById(id, patch) {
  const current = await loadPending(storage);
  const result = updatePendingItem(current, id, patch);
  if (result.ok) await savePending(storage, result.list);
  return result;
}
