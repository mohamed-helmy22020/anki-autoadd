import { sentenceFromPath } from 'shared/utils';

const CLIENT_ORIGINS = new Set([
  'http://localhost:3000',
  'https://localhost:3000',
  'http://127.0.0.1:3000',
  'https://127.0.0.1:3000',
]);

export function clientSentenceFromLink(href, base) {
  try {
    const url = new URL(href, base);
    return CLIENT_ORIGINS.has(url.origin) ? sentenceFromPath(url.pathname) : '';
  } catch {
    return '';
  }
}
