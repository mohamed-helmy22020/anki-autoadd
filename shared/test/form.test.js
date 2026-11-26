import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeDraft, validateSettings } from '../src/settings/form.js';

const valid = {
  sourceLang: 'en',
  targetLang: 'ar',
  deck: 'Default',
  noteType: 'Basic',
  frontField: 'Front',
  backField: 'Back',
  tags: 'anki-autoadd',
  mainTranslationProvider: 'libre',
  providers: { libre: true, google: true, bing: true, ai: true },
  alternativesCount: 3,
  speechRate: 1,
  speechPitch: 1,
  speechVolume: 1,
  sourceVoice: '',
  targetVoice: '',
  aiProvider: 'ollama',
  aiModel: 'llama3.2',
  aiBaseUrl: 'http://localhost:11434',
  aiApiKey: '',
  interceptSentenceLinks: true,
};

test('trims every text field', () => {
  assert.deepEqual(
    normalizeDraft({
      ...valid,
      sourceLang: ' en ',
      targetLang: ' ar ',
      deck: ' Default ',
      noteType: ' Basic ',
      frontField: ' Front ',
      backField: ' Back ',
      tags: ' a, b ',
    }),
    { ...valid, tags: 'a, b' },
  );
});

test('keeps the sentence-link preference', () => {
  assert.equal(normalizeDraft({ ...valid, interceptSentenceLinks: false }).interceptSentenceLinks, false);
  assert.equal(normalizeDraft({ ...valid, interceptSentenceLinks: undefined }).interceptSentenceLinks, true);
});

test('accepts valid settings', () => {
  assert.equal(validateSettings(valid), null);
});

test('rejects equal languages and fields', () => {
  assert.match(validateSettings({ ...valid, targetLang: 'en' }), /different/);
  assert.match(validateSettings({ ...valid, backField: 'Front' }), /different/);
});

test('rejects empty required values', () => {
  assert.match(validateSettings({ ...valid, deck: '' }), /Deck/);
  assert.match(validateSettings({ ...valid, noteType: '' }), /Note type/);
  assert.match(validateSettings({ ...valid, frontField: '' }), /fields/);
});
