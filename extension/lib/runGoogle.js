import { runCachedProvider } from './cachedProvider.js';
import { googleCacheKey, fetchGoogle } from './fetchGoogle.js';

export function runGoogle(word, source, target) {
  return runCachedProvider({
    key: googleCacheKey(word, source, target),
    fetcher: () => fetchGoogle(word, source, target),
  });
}
