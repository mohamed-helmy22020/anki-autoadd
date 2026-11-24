export const AI_KEY_PREFIX = 'enc:v1:';

export function isEncryptedAiKey(value) {
  return typeof value === 'string' && value.startsWith(AI_KEY_PREFIX);
}

export async function encryptAiKeyForRequest(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed || isEncryptedAiKey(trimmed)) return trimmed;

  const response = await chrome.runtime.sendMessage({ type: 'encrypt-ai-key', apiKey: trimmed });
  if (!response?.ok) throw new Error(response?.error || 'AI encryption is not available.');
  return response.data?.encryptedKey ?? '';
}
