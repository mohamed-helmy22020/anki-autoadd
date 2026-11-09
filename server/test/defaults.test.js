import assert from 'node:assert/strict';
import test from 'node:test';
import { buildDefaults } from '../config/defaults.js';

test('uses documented fallbacks for an empty environment', () => {
  assert.deepEqual(buildDefaults({}), {
    sourceLang: 'en',
    targetLang: 'ar',
    deck: 'Default',
    noteType: 'Basic',
    frontField: 'Front',
    backField: 'Back',
    tags: ['anki-autoadd'],
  });
});

test('splits comma-separated tags and trims them', () => {
  const defaults = buildDefaults({ DEFAULT_TAGS: ' one, two ,, three ' });

  assert.deepEqual(defaults.tags, ['one', 'two', 'three']);
});
