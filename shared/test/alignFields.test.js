import assert from 'node:assert/strict';
import test from 'node:test';
import { alignFields } from '../src/settings/alignFields.js';

test('keeps valid fields', () => {
  assert.deepEqual(alignFields(['Front', 'Back'], 'Front', 'Back'), {
    frontField: 'Front',
    backField: 'Back',
  });
});

test('falls back for missing fields', () => {
  assert.deepEqual(alignFields(['A', 'B'], 'X', 'Y'), {
    frontField: 'A',
    backField: 'B',
  });
});
