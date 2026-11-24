import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const PREFIX = 'enc:v1:';

export function hasEncryptionSecret() {
  return Boolean(process.env.AI_ENCRYPTION_SECRET);
}

function secretKey() {
  return crypto.createHash('sha256').update(process.env.AI_ENCRYPTION_SECRET ?? '').digest();
}

export function isEncryptedAiKey(value) {
  return typeof value === 'string' && value.startsWith(PREFIX);
}

export function encryptAiKey(plaintext) {
  if (!hasEncryptionSecret()) {
    throw new Error('AI encryption is not configured.');
  }
  const text = String(plaintext ?? '');
  if (!text) return '';

  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, secretKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return PREFIX + Buffer.concat([iv, tag, ciphertext]).toString('base64');
}

export function decryptAiKey(value) {
  const text = String(value ?? '');
  if (!text) return '';
  if (!isEncryptedAiKey(text)) {
    throw new Error('AI key must be encrypted.');
  }
  if (!hasEncryptionSecret()) {
    throw new Error('AI encryption is not configured.');
  }

  const raw = Buffer.from(text.slice(PREFIX.length), 'base64');
  const iv = raw.subarray(0, 12);
  const tag = raw.subarray(12, 28);
  const ciphertext = raw.subarray(28);

  const decipher = crypto.createDecipheriv(ALGORITHM, secretKey(), iv);
  decipher.setAuthTag(tag);
  return decipher.update(ciphertext) + decipher.final('utf8');
}
