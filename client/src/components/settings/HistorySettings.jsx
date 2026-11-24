'use client';

import { HistorySettings as SharedHistorySettings } from 'shared/components';
import { clearRecentWords, countRecentWords } from '../../storage/recent.js';

export function HistorySettings({ onNotify }) {
  return (
    <SharedHistorySettings
      count={countRecentWords()}
      onClear={clearRecentWords}
      onNotify={onNotify}
    />
  );
}
