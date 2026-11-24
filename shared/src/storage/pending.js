import { splitStorageArgs } from './resolveStorageArgs.js';
import { PENDING_KEY } from './keys.js';

export async function loadPending(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    const raw = await storage.get(PENDING_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function savePending(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const list = rest[0];
  try {
    await storage.set(PENDING_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage failures.
  }
}

export async function enqueuePending(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const item = rest[0];
  const existing = await loadPending(storage);
  const duplicate = existing.some(
    (entry) => entry.word === item.word && entry.translation === item.translation,
  );
  if (duplicate) return existing;
  const next = [...existing, item];
  await savePending(storage, next);
  return next;
}

export async function removePending(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const id = rest[0];
  const next = (await loadPending(storage)).filter((item) => item.id !== id);
  await savePending(storage, next);
  return next;
}
