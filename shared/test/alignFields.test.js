import assert from 'node:assert/strict';
import test from 'node:test';
import { alignFields } from '../src/settings/alignFields.js';

test('keeps valid field choices', () => {
  assert.deepEqual(alignFields(['Front', 'Back'], 'Back', 'Front'), {
    frontField: 'Back',
    backField: 'Front',
  });
});

test('falls back to the first field for the front', () => {
  assert.deepEqual(alignFields(['Question', 'Answer'], 'Front', 'Back'), {
    frontField: 'Question',
    backField: 'Answer',
  });
});

test('picks a different back field when only the front is valid', () => {
  assert.deepEqual(alignFields(['Front', 'Back'], 'Front', 'Missing'), {
    frontField: 'Front',
    backField: 'Back',
  });
});

test('returns the given fields when there are no options', () => {
  assert.deepEqual(alignFields([], 'Front', 'Back'), {
    frontField: 'Front',
    backField: 'Back',
  });
});
