import assert from 'node:assert/strict';
import test from 'node:test';
import { providerLanguageCode } from '../src/settings/languages.js';

test('maps app language codes to provider-specific codes', () => {
  assert.equal(providerLanguageCode('google', 'zh'), 'zh-CN');
  assert.equal(providerLanguageCode('bing', 'zh'), 'zh-Hans');
  assert.equal(providerLanguageCode('libre', 'zh'), 'zh');
  assert.equal(providerLanguageCode('bing', 'arz'), 'arz');
  assert.equal(providerLanguageCode('google', 'arz'), 'ar');
});

test('leaves auto and unknown codes unchanged', () => {
  assert.equal(providerLanguageCode('bing', 'auto'), 'auto');
  assert.equal(providerLanguageCode('google', 'xx'), 'xx');
});
