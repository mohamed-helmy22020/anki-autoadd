import assert from 'node:assert/strict';
import test from 'node:test';

const store = new Map();
globalThis.localStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => {
    store.set(key, String(value));
  },
  removeItem: (key) => {
    store.delete(key);
  },
  clear: () => store.clear(),
};

const { getCachedTranslation, setCachedTranslation, translationCacheKey } = await import(
  '../src/storage/translationCache.js'
);

test('stores and returns a successful translation', () => {
  store.clear();
  const key = translationCacheKey({ provider: 'google', q: 'hello', source: 'en', target: 'ar' });
  setCachedTranslation(key, { translatedText: 'مرحبا' });
  assert.deepEqual(getCachedTranslation(key), { translatedText: 'مرحبا' });
});

test('returns null for missing entries', () => {
  store.clear();
  const key = translationCacheKey({ provider: 'google', q: 'missing', source: 'en', target: 'ar' });
  assert.equal(getCachedTranslation(key), null);
});

test('expires entries after the TTL', () => {
  store.clear();
  const realNow = Date.now;
  let now = realNow();
  Date.now = () => now;
  const key = translationCacheKey({ provider: 'bing', q: 'hi', source: 'en', target: 'ar' });
  setCachedTranslation(key, { translatedText: 'أهلا' });
  assert.deepEqual(getCachedTranslation(key), { translatedText: 'أهلا' });
  now += 7 * 24 * 60 * 60 * 1000 + 1;
  assert.equal(getCachedTranslation(key), null);
  Date.now = realNow;
});
