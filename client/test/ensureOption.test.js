import assert from 'node:assert/strict';
import test from 'node:test';
import { ensureOption } from '../src/utils/ensureOption.js';

const options = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'Arabic' },
];

test('keeps the list when the code already exists', () => {
  assert.equal(ensureOption(options, 'en'), options);
});

test('appends an unknown code', () => {
  assert.deepEqual(ensureOption(options, 'fr'), [...options, { code: 'fr', name: 'fr' }]);
});

test('ignores an empty code', () => {
  assert.equal(ensureOption(options, ''), options);
});
