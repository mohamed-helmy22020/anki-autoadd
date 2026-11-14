'use client';

import { useEffect, useState } from 'react';
import { clearRecentWords, countRecentWords } from '../../storage/recent.js';

export function HistorySettings({ onNotify }) {
  const [recentCount, setRecentCount] = useState(0);

  const refresh = () => setRecentCount(countRecentWords());

  useEffect(() => {
    refresh();
  }, []);

  const clear = () => {
    clearRecentWords();
    setRecentCount(0);
    onNotify?.('Recent words cleared');
  };

  return (
    <section className="settings-section">
      <h3>History</h3>
      <p className="section-hint">Words you looked up from the home page.</p>

      <div className="field">
        <span>Recent words ({recentCount})</span>
        <button
          type="button"
          className="button button-danger section-action"
          onClick={clear}
          disabled={recentCount === 0}
        >
          Clear recent words
        </button>
      </div>
    </section>
  );
}
