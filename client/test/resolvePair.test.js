import assert from 'node:assert/strict';
import test from 'node:test';
import { resolvePair } from '../src/lib/resolvePair.js';

test('prefers URL language params', () => {
  assert.deepEqual(
    resolvePair({
      source: 'en',
      target: 'fr',
      recentSource: 'auto',
      recentTarget: 'es',
      settingsTarget: 'de',
    }),
    { source: 'en', target: 'fr' },
  );
});

test('falls back through recent and settings languages', () => {
  assert.deepEqual(
    resolvePair({ source: null, target: null, recentSource: 'ja', recentTarget: null, settingsTarget: 'de' }),
    { source: 'ja', target: 'de' },
  );
  assert.deepEqual(
    resolvePair({ source: 'bad', target: 'bad', recentSource: null, recentTarget: 'es', settingsTarget: null }),
    { source: 'auto', target: 'es' },
  );
});
