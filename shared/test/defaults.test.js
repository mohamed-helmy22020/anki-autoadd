import assert from 'node:assert/strict';
import test from 'node:test';
import { FALLBACK_SETTINGS } from '../src/settings/defaults.js';

test('fallback settings include an ai provider default', () => {
  assert.equal(FALLBACK_SETTINGS.aiProvider, 'ollama');
  assert.equal(FALLBACK_SETTINGS.providers.ai, false);
  assert.equal(FALLBACK_SETTINGS.interceptSentenceLinks, true);
});
