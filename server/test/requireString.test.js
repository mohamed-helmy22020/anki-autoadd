import assert from 'node:assert/strict';
import test from 'node:test';
import { requireString } from '../lib/requireString.js';

test('trims a non-empty string', () => {
  assert.equal(requireString('  hello  ', 'q'), 'hello');
});

test('rejects missing, empty and non-string values', () => {
  for (const value of [undefined, null, '', '   ', 42]) {
    assert.throws(
      () => requireString(value, 'q'),
      (error) => error.status === 400 && error.message === '"q" is required.',
    );
  }
});
