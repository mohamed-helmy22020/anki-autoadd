export const MAX_RECENT = 8;

export function normalizeRecentItem(item) {
  if (typeof item === 'string') {
    return { word: item, source: null, target: null };
  }
  if (item && typeof item.word === 'string') {
    return {
      word: item.word,
      source: item.source ?? null,
      target: item.target ?? null,
    };
  }
  return null;
}
