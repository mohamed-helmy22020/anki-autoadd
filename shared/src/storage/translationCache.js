export function translationCacheKey(parts) {
  return JSON.stringify(parts);
}
export * from './translationCacheRead.js';
export * from './translationCacheWrite.js';
