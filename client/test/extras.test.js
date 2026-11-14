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

test('round-trips an added translation', () => {
  addExtra('hello', 'en', 'ar', 'مرحبا');
  assert.deepEqual(loadExtras('hello', 'en', 'ar'), ['مرحبا']);
});

test('keeps translations separate per language pair', () => {
  addExtra('world', 'en', 'ar', 'عالم');
  assert.deepEqual(loadExtras('world', 'en', 'ar'), ['عالم']);
  assert.deepEqual(loadExtras('world', 'ar', 'en'), []);
});

test('ignores duplicates for the same word and pair', () => {
  addExtra('again', 'en', 'ar', 'ثانية');
  addExtra('again', 'en', 'ar', 'ثانية');
  assert.deepEqual(loadExtras('again', 'en', 'ar'), ['ثانية']);
});

test('ignores empty translations', () => {
  addExtra('empty', 'en', 'ar', '   ');
  assert.deepEqual(loadExtras('empty', 'en', 'ar'), []);
});


test('removes a specific custom translation', () => {
  addExtra('bye', 'en', 'ar', 'وداعا');
  addExtra('bye', 'en', 'ar', 'مع السلامة');
  removeExtra('bye', 'en', 'ar', 'وداعا');
  assert.deepEqual(loadExtras('bye', 'en', 'ar'), ['مع السلامة']);
});
