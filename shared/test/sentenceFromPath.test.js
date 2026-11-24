import assert from 'node:assert/strict';
import test from 'node:test';
import { sentenceFromPath } from '../src/utils/sentenceFromPath.js';

test('reads the sentence from a sentence route', () => {
  assert.equal(sentenceFromPath('/sentence/serendipity?source=en'), 'serendipity');
  assert.equal(sentenceFromPath('/sentence/two%20words'), 'two words');
});

test('returns nothing on other routes', () => {
  assert.equal(sentenceFromPath('/'), '');
  assert.equal(sentenceFromPath('/docs'), '');
  assert.equal(sentenceFromPath(), '');
});
