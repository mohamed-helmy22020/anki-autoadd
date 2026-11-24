import { createChromeStorageAdapter } from 'shared/storage';
import { loadSaved, saveSaved } from 'shared/storage';
import { addSavedItem, removeSavedById, updateSavedItem, clearSavedList, isSavedDuplicate } from 'shared/queue';

const storage = createChromeStorageAdapter();

export async function loadSavedQueue() {
  return loadSaved(storage);
}

export async function saveSavedQueue(list) {
  await saveSaved(storage, list);
}

export async function addSavedEntry(item) {
  const current = await loadSaved(storage);
  if (isSavedDuplicate(current, item)) return { list: current, added: false };
  const next = addSavedItem(current, item);
  await saveSaved(storage, next);
  return { list: next, added: true };
}

export async function removeSavedEntry(id) {
  const current = await loadSaved(storage);
  const next = removeSavedById(current, id);
  await saveSaved(storage, next);
  return next;
}

export async function updateSavedEntry(id, patch) {
  const current = await loadSaved(storage);
  const next = updateSavedItem(current, id, patch);
  await saveSaved(storage, next);
  return next;
}

export async function clearSavedQueue() {
  await saveSaved(storage, clearSavedList());
  return [];
}
