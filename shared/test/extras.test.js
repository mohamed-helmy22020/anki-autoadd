import assert from 'node:assert/strict';
import test from 'node:test';
import { addExtra, loadExtras, removeExtra } from '../src/storage/extras.js';

const store = new Map();

globalThis.window = {};
globalThis.localStorage = {
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
};

test('round-trips an added translation', async () => {
  await addExtra('hello', 'en', 'ar', 'مرحبا');
  assert.deepEqual(await loadExtras('hello', 'en', 'ar'), ['مرحبا']);
});

test('keeps translations separate per language pair', async () => {
  await addExtra('world', 'en', 'ar', 'عالم');
  assert.deepEqual(await loadExtras('world', 'en', 'ar'), ['عالم']);
  assert.deepEqual(await loadExtras('world', 'ar', 'en'), []);
});

test('ignores duplicates for the same word and pair', async () => {
  await addExtra('again', 'en', 'ar', 'ثانية');
  await addExtra('again', 'en', 'ar', 'ثانية');
  assert.deepEqual(await loadExtras('again', 'en', 'ar'), ['ثانية']);
});

test('ignores empty translations', async () => {
  await addExtra('empty', 'en', 'ar', '   ');
  assert.deepEqual(await loadExtras('empty', 'en', 'ar'), []);
});


test('removes a specific custom translation', async () => {
  await addExtra('bye', 'en', 'ar', 'وداعا');
  await addExtra('bye', 'en', 'ar', 'مع السلامة');
  await removeExtra('bye', 'en', 'ar', 'وداعا');
  assert.deepEqual(await loadExtras('bye', 'en', 'ar'), ['مع السلامة']);
});
