import { safeDecode } from '../utils/safeDecode.js';

export function sentenceFromPath(pathname) {
  const path = pathname?.split(/[?#]/, 1)[0] ?? '';
  const match = path.match(/^\/sentence\/([^/]+)/);
  return match ? safeDecode(match[1]).trim() : '';
}
