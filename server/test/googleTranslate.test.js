import assert from 'node:assert/strict';
import test from 'node:test';
import { parseGoogleTranslation } from '../services/googletranslate/parse.js';

test('joins translated segments', () => {
  const data = [[['Hello ', 'Hola ', null, null, 1], ['world', 'mundo', null, null, 2]]];
  assert.equal(parseGoogleTranslation(data), 'Hello world');
});

test('returns an empty string for missing data', () => {
  assert.equal(parseGoogleTranslation(null), '');
  assert.equal(parseGoogleTranslation([[]]), '');
});
