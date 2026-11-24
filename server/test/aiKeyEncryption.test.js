import assert from 'node:assert/strict';
import test from 'node:test';
import http from 'node:http';
import { createApp } from '../app.js';
import { decryptAiKey } from '../services/ai/aiKeyCrypto.js';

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

test('encrypts and decrypts an AI key', async () => {
  const response = await fetch(`${baseUrl}/api/ai-key/encrypt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: 'secret-key' }),
  });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.match(data.encryptedKey, /^enc:v1:/);
  assert.equal(decryptAiKey(data.encryptedKey), 'secret-key');
});

test('returns a setup error when the secret is missing', async () => {
  const previous = process.env.AI_ENCRYPTION_SECRET;
  delete process.env.AI_ENCRYPTION_SECRET;
  try {
    const response = await fetch(`${baseUrl}/api/ai-key/encrypt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apiKey: 'secret-key' }),
    });
    const data = await response.json();
    assert.equal(response.status, 503);
    assert.equal(data.setupError, true);
  } finally {
    process.env.AI_ENCRYPTION_SECRET = previous;
  }
});

test('rejects a plaintext apiKey field', async () => {
  const response = await fetch(`${baseUrl}/api/ai-translate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: 'hello', target: 'es', apiKey: 'plaintext' }),
  });
  assert.equal(response.status, 400);
});
