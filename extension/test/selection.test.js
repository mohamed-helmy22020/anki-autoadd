import assert from 'node:assert/strict';
import test from 'node:test';
import { splitSelectionWords, isMultiWordSelection } from '../lib/selectionWords.js';

test('splits multi-word selections', () => {
  assert.deepEqual(splitSelectionWords('hello world'), ['hello', 'world']);
  assert.equal(isMultiWordSelection('hello world'), true);
});

test('ignores empty selections', () => {
  assert.deepEqual(splitSelectionWords('   '), []);
  assert.equal(isMultiWordSelection('one'), false);
});
