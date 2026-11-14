import assert from 'node:assert/strict';
import test from 'node:test';

const store = new Map();
globalThis.localStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
  clear: () => store.clear(),
};

const { addExtra, countExtras, clearExtras } = await import('../src/storage/extras.js');
const {
  setCachedTranslation,
  countCachedTranslations,
  clearTranslationCache,
  translationCacheKey,
} = await import('../src/storage/translationCache.js');

test('clears custom translations and updates the count', () => {
  store.clear();
  addExtra('hello', 'en', 'ar', 'مرحبا');
  assert.equal(countExtras(), 1);
  clearExtras();
  assert.equal(countExtras(), 0);
});

test('clears the translation cache and updates the count', () => {
  store.clear();
  const key = translationCacheKey({ provider: 'google', q: 'hello', source: 'en', target: 'ar' });
  setCachedTranslation(key, { translatedText: 'مرحبا' });
  assert.equal(countCachedTranslations(), 1);
  clearTranslationCache();
  assert.equal(countCachedTranslations(), 0);
});
