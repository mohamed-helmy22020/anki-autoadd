import assert from 'node:assert/strict';
import test from 'node:test';
import { buildNotePayload, validateNoteValues } from '../lib/notePayload.js';

test('builds a note payload from settings', () => {
  const payload = buildNotePayload({
    word: 'hello',
    translation: 'hola',
    settings: { deck: 'D', noteType: 'Basic', frontField: 'Front', backField: 'Back', tags: 't' },
  });
  assert.equal(payload.word, 'hello');
  assert.deepEqual(payload.tags, ['t']);
});

test('rejects identical field values', () => {
  assert.equal(validateNoteValues('same', 'same'), 'The front and back values must be different.');
  assert.equal(validateNoteValues('a', 'b'), null);
});
