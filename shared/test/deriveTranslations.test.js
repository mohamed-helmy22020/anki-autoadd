import assert from 'node:assert/strict';
import test from 'node:test';
import { deriveWordTranslations } from '../src/utils/deriveTranslations.js';

const done = (translatedText, result = {}) => ({
  status: 'done',
  result: { translatedText, ...result },
  error: null,
});
const loading = { status: 'loading', result: null, error: null };
const failed = (message) => ({ status: 'error', result: null, error: message });

const settings = {
  mainTranslationProvider: 'google',
  providers: { libre: true, google: true, bing: true, ai: false },
  sourceLang: 'en',
};

test('pending providers become skeletons, failed ones carry their error', () => {
  const derived = deriveWordTranslations(
    {
      providers: {
        libre: done('libre text', { alternatives: ['alt'] }),
        google: loading,
        bing: failed('Bing Translate is offline.'),
      },
    },
    settings,
    [],
  );

  assert.deepEqual(
    derived.providers.map((provider) => [provider.key, provider.status]),
    [
      ['google', 'loading'],
      ['bing', 'error'],
      ['libre', 'done'],
    ],
  );
  assert.equal(derived.providers[1].error, 'Bing Translate is offline.');
  assert.deepEqual(derived.translations, ['libre text', 'alt']);
});

test('disabled providers render nothing at all', () => {
  const derived = deriveWordTranslations(
    {
      providers: {
        libre: done('libre text', { alternatives: ['alt'] }),
        google: loading,
        bing: done('bing text'),
      },
    },
    { ...settings, providers: { libre: false, google: true, bing: true, ai: false } },
    [],
  );

  assert.deepEqual(
    derived.providers.map((provider) => provider.key),
    ['google', 'bing'],
  );
  assert.deepEqual(derived.alternatives, []);
});

test('translations combine done providers, alternatives, and extras', () => {
  const derived = deriveWordTranslations(
    {
      providers: {
        libre: done('libre text', { alternatives: ['alt'] }),
        google: done('google text'),
        bing: loading,
      },
    },
    settings,
    ['manual'],
  );

  assert.deepEqual(derived.translations, ['google text', 'libre text', 'alt', 'manual']);
});
