import { createChromeStorageAdapter, getCachedTranslation, setCachedTranslation } from 'shared/storage';
import { providerResult } from './providerState.js';

const storage = createChromeStorageAdapter();

export async function runCachedProvider({ key, fetcher }) {
  const cached = await getCachedTranslation(storage, key);
  if (cached) return providerResult('done', cached, null);

  const result = await fetcher();
  await setCachedTranslation(storage, key, result);
  return providerResult('done', result, null);
}
