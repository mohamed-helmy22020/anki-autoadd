import assert from 'node:assert/strict';
import test from 'node:test';
import { sentenceLinksEnabled } from '../lib/sentenceLinksEnabled.js';

test('reads the stored sentence-link preference', () => {
  assert.equal(sentenceLinksEnabled(null), true);
  assert.equal(sentenceLinksEnabled(JSON.stringify({ interceptSentenceLinks: false })), false);
  assert.equal(sentenceLinksEnabled(JSON.stringify({ interceptSentenceLinks: true })), true);
  assert.equal(sentenceLinksEnabled('{'), true);
});
