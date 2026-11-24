import assert from 'node:assert/strict';
import test from 'node:test';
import { providerResult, toError } from '../lib/providerState.js';

test('builds a provider result', () => {
  assert.deepEqual(providerResult('done', { translatedText: 'hi' }, null), {
    status: 'done',
    result: { translatedText: 'hi' },
    error: null,
  });
});

test('converts an error to a provider result', () => {
  const result = toError(new Error('boom'));
  assert.equal(result.status, 'error');
  assert.equal(result.error, 'boom');
});
