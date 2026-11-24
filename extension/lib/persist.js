import { createChromeStorageAdapter, loadExtras, addExtra } from 'shared/storage';
import { loadRecentWords, addRecentWord } from 'shared/storage';

const storage = createChromeStorageAdapter();
const LAST_PAIR_KEY = 'anki-autoadd.lastPair.v1';

export async function loadLastPair() {
  try {
    const raw = await storage.get(LAST_PAIR_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function storeLastPair(pair) {
  try {
    await storage.set(LAST_PAIR_KEY, JSON.stringify(pair));
  } catch {
    // Ignore storage failures.
  }
}

export async function loadRecent(source, target) {
  return loadRecentWords(storage, source, target);
}

export async function recordRecent(word, source, target) {
  await addRecentWord(storage, word, source, target);
}


export async function loadCustomTranslations(word, source, target) {
  return loadExtras(storage, word, source, target);
}

export async function addCustomTranslation(word, source, target, text) {
  await addExtra(storage, word, source, target, text);
}
