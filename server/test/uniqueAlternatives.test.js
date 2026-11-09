import assert from 'node:assert/strict';
import test from 'node:test';
import { uniqueAlternatives } from '../services/libretranslate/alternatives.js';

test('drops the main translation, blanks and duplicates', () => {
  const result = uniqueAlternatives('hello', ['hello', 'hi', '  ', 'hi', 'hey'], 3);

  assert.deepEqual(result, ['hi', 'hey']);
});

test('trims candidates and stops at the limit', () => {
  const result = uniqueAlternatives('hello', [' hi ', 'hey', 'howdy', 'yo'], 2);

  assert.deepEqual(result, ['hi', 'hey']);
});

test('ignores non-string candidates', () => {
  const result = uniqueAlternatives('hello', [null, 7, 'hi'], 3);

  assert.deepEqual(result, ['hi']);
});
