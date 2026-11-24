import assert from 'node:assert/strict';
import test from 'node:test';
import { isSavedUpdateDuplicate } from '../lib/savedUpdateGuard.js';

test('detects a duplicate update', () => {
  const list = [
    { id: '1', word: 'hi', translation: 'hola' },
    { id: '2', word: 'bye', translation: 'adios' },
  ];
  assert.equal(isSavedUpdateDuplicate(list, '1', { word: 'bye', translation: 'adios' }), true);
});

test('allows a non-duplicate update', () => {
  const list = [{ id: '1', word: 'hi', translation: 'hola' }];
  assert.equal(isSavedUpdateDuplicate(list, '1', { translation: 'hello' }), false);
});
