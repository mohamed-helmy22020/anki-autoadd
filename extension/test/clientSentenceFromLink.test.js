import assert from 'node:assert/strict';
import test from 'node:test';
import { clientSentenceFromLink } from '../lib/clientSentenceFromLink.js';

const base = 'https://example.com/page';

test('reads loopback sentence links over http and https', () => {
  assert.equal(clientSentenceFromLink('http://localhost:3000/sentence/Or', base), 'Or');
  assert.equal(clientSentenceFromLink('https://localhost:3000/sentence/Or', base), 'Or');
  assert.equal(clientSentenceFromLink('http://127.0.0.1:3000/sentence/It%27s', base), "It's");
  assert.equal(clientSentenceFromLink('https://127.0.0.1:3000/sentence/It%27s', base), "It's");
});

test('ignores other links', () => {
  assert.equal(clientSentenceFromLink('http://example.com/Or', base), '');
  assert.equal(clientSentenceFromLink('http://example.com:3000/sentence/Or', base), '');
  assert.equal(clientSentenceFromLink('http://localhost:5011/sentence/Or', base), '');
  assert.equal(clientSentenceFromLink('http://localhost:3000/other/Or', base), '');
  assert.equal(clientSentenceFromLink('http://localhost:3000/sentence/', base), '');
  assert.equal(clientSentenceFromLink('http://[', base), '');
});
