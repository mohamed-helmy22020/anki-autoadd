import assert from 'node:assert/strict';
import test from 'node:test';
import { safeDecode } from '../src/utils/safeDecode.js';

test('decodes percent-encoded text', () => {
  assert.equal(safeDecode('caf%C3%A9'), 'café');
});

test('returns the input when decoding fails', () => {
  assert.equal(safeDecode('100%'), '100%');
});
