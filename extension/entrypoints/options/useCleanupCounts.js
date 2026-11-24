import { useCallback, useEffect, useState } from 'react';
import {
  createChromeStorageAdapter,
  countRecentWords,
  countCachedTranslations,
  countExtras,
} from 'shared/storage';

const storage = createChromeStorageAdapter();

export function useCleanupCounts() {
  const [counts, setCounts] = useState({ recent: 0, cache: 0, extras: 0 });

  const refresh = useCallback(async () => {
    const [recent, cache, extras] = await Promise.all([
      countRecentWords(storage),
      countCachedTranslations(storage),
      countExtras(storage),
    ]);
    setCounts({ recent, cache, extras });
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return { counts, refresh };
}
