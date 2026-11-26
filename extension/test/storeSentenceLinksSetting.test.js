import assert from 'node:assert/strict';
import test from 'node:test';
import { SETTINGS_KEY } from 'shared/storage';
import { storeSentenceLinksSetting } from '../lib/storeSentenceLinksSetting.js';

function setup(raw) {
  let written;
  globalThis.chrome = {
    storage: {
      local: {
        get: async (key) => ({ [key]: raw }),
        set: async (items) => { written = items; },
      },
    },
  };
  return () => written;
}

test('stores the preference without dropping other settings', async () => {
  const written = setup(JSON.stringify({ sourceLang: 'en', interceptSentenceLinks: true }));
  try {
    await storeSentenceLinksSetting(false);
    assert.deepEqual(JSON.parse(written()[SETTINGS_KEY]), { sourceLang: 'en', interceptSentenceLinks: false });
  } finally {
    delete globalThis.chrome;
  }
});

test('recovers from unusable stored settings', async () => {
  const written = setup('{');
  try {
    await storeSentenceLinksSetting(true);
    assert.deepEqual(JSON.parse(written()[SETTINGS_KEY]), { interceptSentenceLinks: true });
  } finally {
    delete globalThis.chrome;
  }
});
