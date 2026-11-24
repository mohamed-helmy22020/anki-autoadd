import { runCachedProvider } from './cachedProvider.js';
import { libreCacheKey, fetchLibre } from './fetchLibre.js';

export function runLibre(word, source, target, alternatives) {
  return runCachedProvider({
    key: libreCacheKey(word, source, target, alternatives),
    fetcher: () => fetchLibre(word, source, target, alternatives),
  });
}
