'use client';

import { StorageSettings as SharedStorageSettings } from 'shared/components';
import { clearExtras, countExtras } from '../../storage/extras.js';
import { clearTranslationCache, countCachedTranslations } from '../../storage/translationCache.js';

export function StorageSettings({ onNotify }) {
  return (
    <SharedStorageSettings
      counts={{ cache: countCachedTranslations(), extras: countExtras() }}
      onClear={{ cache: clearTranslationCache, extras: clearExtras }}
      onNotify={onNotify}
    />
  );
}
