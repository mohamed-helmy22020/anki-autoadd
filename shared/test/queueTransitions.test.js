import assert from 'node:assert/strict';
import test from 'node:test';
import {
  enqueuePendingTransition,
  removePendingById,
  updatePendingItem,
  addSavedItem,
  removeSavedById,
  updateSavedItem,
  clearSavedList,
} from '../src/queue/transitions.js';

test('enqueues and dedupes pending items', () => {
  const first = enqueuePendingTransition([], { word: 'hi', translation: 'hola', id: '1' });
  const second = enqueuePendingTransition(first, { word: 'hi', translation: 'hola', id: '2' });
  assert.equal(second.length, 1);
});

test('removes pending on duplicate', () => {
  const list = [{ id: '1', word: 'hi', translation: 'hola' }];
  assert.deepEqual(removePendingById(list, '1'), []);
});

test('updates pending unless it creates a duplicate', () => {
  const list = [
    { id: '1', word: 'hi', translation: 'hola' },
    { id: '2', word: 'bye', translation: 'adios' },
  ];
  const result = updatePendingItem(list, '1', { word: 'bye', translation: 'adios' });
  assert.equal(result.ok, false);
});

test('adds saved items and clears them', () => {
  const list = addSavedItem([], { word: 'hi', translation: 'hola' });
  assert.equal(list.length, 1);
  assert.equal(clearSavedList().length, 0);
});

test('updates and removes saved items', () => {
  const list = addSavedItem([], { word: 'hi', translation: 'hola' });
  const id = list[0].id;
  const updated = updateSavedItem(list, id, { translation: 'hello' });
  assert.equal(updated[0].translation, 'hello');
  assert.equal(removeSavedById(updated, id).length, 0);
});
