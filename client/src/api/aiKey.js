import { request } from './request.js';

export function isEncryptedAiKey(value) {
  return typeof value === 'string' && value.startsWith('enc:v1:');
}

export async function encryptAiKey(plaintext) {
  return request('/api/ai-key/encrypt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: plaintext }),
  });
}

export async function encryptKeyForRequest(value, apiClient) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed || isEncryptedAiKey(trimmed)) return trimmed;
  const result = await (apiClient ?? { encryptAiKey }).encryptAiKey(trimmed);
  return result?.encryptedKey ?? '';
}
