export const MAX_ENTRIES = 200;

export function normalizeExtra(item) {
  if (!item || typeof item.word !== 'string' || typeof item.text !== 'string') return null;
  return {
    word: item.word,
    source: item.source ?? null,
    target: item.target ?? null,
    text: item.text,
  };
}

export function inExtraPair(item, word, source, target) {
  return (
    item.word.toLowerCase() === word.toLowerCase() &&
    item.source === source &&
    item.target === target
  );
}
