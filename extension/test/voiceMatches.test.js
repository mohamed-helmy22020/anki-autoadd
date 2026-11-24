import assert from 'node:assert/strict';
import test from 'node:test';
import { voiceMatches } from '../lib/voiceMatches.js';

test('matches voices by base language', () => {
  assert.equal(voiceMatches({ lang: 'en-US' }, 'en'), true);
  assert.equal(voiceMatches({ lang: 'fr-FR' }, 'en'), false);
});

test('accepts all voices for an empty code', () => {
  assert.equal(voiceMatches({ lang: 'en-US' }, ''), true);
});
