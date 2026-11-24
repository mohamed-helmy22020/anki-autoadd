import assert from 'node:assert/strict';
import test from 'node:test';
import http from 'node:http';
import { createApp } from '../app.js';
import { encryptAiKey } from '../services/ai/index.js';

process.env.AI_ENCRYPTION_SECRET = 'test-secret';
process.env.LIBRETRANSLATE_URL = 'http://example.test';
process.env.ANKI_CONNECT_URL = 'http://example.test';

let server;
let baseUrl;

test.before(async () => {
  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => {
  server.close();
});

test('translates via the AI provider with an encrypted key', async () => {
  const encryptedKey = encryptAiKey('secret-key');
  const originalFetch = global.fetch;
  global.fetch = async (url, options) =>
    String(url).includes('/chat/completions')
      ? new Response(JSON.stringify({ choices: [{ message: { content: 'Hola.' } }] }), { status: 200, headers: { 'Content-Type': 'application/json' } })
      : originalFetch(url, options);

  try {
    const response = await fetch(`${baseUrl}/api/ai-translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: 'hello',
        source: 'en',
        target: 'es',
        provider: 'openai',
        model: 'gpt-4o-mini',
        baseUrl: 'https://api.openai.com/v1',
        encryptedKey,
      }),
    });
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.equal(data.translatedText, 'Hola.');
  } finally {
    global.fetch = originalFetch;
  }
});

test('lists models via the AI provider with an encrypted key', async () => {
  const encryptedKey = encryptAiKey('secret-key');
  const originalFetch = global.fetch;
  global.fetch = async (url, options) =>
    String(url).includes('/models')
      ? new Response(JSON.stringify({ data: [{ id: 'gpt-4o-mini' }] }), { status: 200 })
      : originalFetch(url, options);

  try {
    const response = await fetch(`${baseUrl}/api/ai-models`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        provider: 'openai',
        baseUrl: 'https://api.openai.com/v1',
        encryptedKey,
      }),
    });
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.deepEqual(data.models, ['gpt-4o-mini']);
  } finally {
    global.fetch = originalFetch;
  }
});
