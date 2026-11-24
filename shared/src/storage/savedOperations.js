import { splitStorageArgs } from './resolveStorageArgs.js';
import { loadSaved, saveSaved } from './savedStorage.js';

export async function addSaved(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const item = rest[0];
  const entry = { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
  const next = [entry, ...(await loadSaved(storage))];
  await saveSaved(storage, next);
  return next;
}

export async function removeSaved(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const id = rest[0];
  const next = (await loadSaved(storage)).filter((item) => item.id !== id);
  await saveSaved(storage, next);
  return next;
}

export async function updateSaved(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const id = rest[0];
  const patch = rest[1];
  const next = (await loadSaved(storage)).map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
  await saveSaved(storage, next);
  return next;
}

export async function clearSaved(...args) {
  const { storage } = splitStorageArgs(args);
  await saveSaved(storage, []);
  return [];
}
