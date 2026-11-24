import assert from 'node:assert/strict';
import test from 'node:test';
import { parseTags } from '../src/settings/tags.js';

test('splits comma-separated tags', () => {
  assert.deepEqual(parseTags(' one, two ,, three '), ['one', 'two', 'three']);
});

test('returns an empty list for empty input', () => {
  assert.deepEqual(parseTags(''), []);
  assert.deepEqual(parseTags(null), []);
});
