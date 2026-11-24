import { runCachedProvider } from './cachedProvider.js';
import { bingCacheKey, fetchBing } from './fetchBing.js';

export function runBing(word, source, target) {
  return runCachedProvider({
    key: bingCacheKey(word, source, target),
    fetcher: () => fetchBing(word, source, target),
  });
}
