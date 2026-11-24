import { splitStorageArgs } from './resolveStorageArgs.js';
import { EXTRAS_KEY } from './keys.js';
import { inExtraPair } from './extrasNormalize.js';
import { readAll, writeAll } from './extrasStorage.js';

export async function addExtra(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const word = rest[0];
  const source = rest[1];
  const target = rest[2];
  const text = rest[3];
  const trimmedWord = String(word ?? '').trim();
  const trimmedText = String(text ?? '').trim();
  if (!trimmedWord || !trimmedText) return;

  const restItems = (await readAll(storage)).filter(
    (item) => !(inExtraPair(item, trimmedWord, source, target) && item.text === trimmedText),
  );

  await writeAll(storage, [{ word: trimmedWord, source, target, text: trimmedText }, ...restItems]);
}

export async function removeExtra(...args) {
  const { storage, rest } = splitStorageArgs(args);
  const word = rest[0];
  const source = rest[1];
  const target = rest[2];
  const text = rest[3];
  const trimmedWord = String(word ?? '').trim();
  const trimmedText = String(text ?? '').trim();
  if (!trimmedWord || !trimmedText) return;

  const restItems = (await readAll(storage)).filter(
    (item) => !(inExtraPair(item, trimmedWord, source, target) && item.text === trimmedText),
  );
  await writeAll(storage, restItems);
}

export async function clearExtras(...args) {
  const { storage } = splitStorageArgs(args);
  try {
    await storage.remove(EXTRAS_KEY);
  } catch {
    // Ignore storage failures.
  }
}
