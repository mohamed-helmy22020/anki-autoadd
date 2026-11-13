const KEY = 'anki-autoadd.extras.v1';
const MAX_ENTRIES = 200;

function normalize(item) {
  if (!item || typeof item.word !== 'string' || typeof item.text !== 'string') return null;
  return {
    word: item.word,
    source: item.source ?? null,
    target: item.target ?? null,
    text: item.text,
  };
}

function readAll() {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalize).filter(Boolean);
  } catch {
    return [];
  }
}

function writeAll(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX_ENTRIES)));
  } catch {
    // Ignore storage failures.
  }
}

function inPair(item, word, source, target) {
  return (
    item.word.toLowerCase() === word.toLowerCase() &&
    item.source === source &&
    item.target === target
  );
}

export function loadExtras(word, source, target) {
  if (!word) return [];
  return readAll()
    .filter((item) => inPair(item, word, source, target))
    .map((item) => item.text);
}

export function addExtra(word, source, target, text) {
  const trimmedWord = String(word ?? '').trim();
  const trimmedText = String(text ?? '').trim();
  if (!trimmedWord || !trimmedText) return;

  const rest = readAll().filter(
    (item) => !(inPair(item, trimmedWord, source, target) && item.text === trimmedText),
  );

  writeAll([{ word: trimmedWord, source, target, text: trimmedText }, ...rest]);
}
