'use client';

import { clearRecentWords } from '../../storage/recent.js';

export function HistorySettings({ onNotify }) {
  const clear = () => {
    clearRecentWords();
    onNotify?.('Recent words cleared');
  };

  return (
    <section className="settings-section">
      <h3>History</h3>
      <p className="section-hint">Words you looked up from the home page.</p>
      <button type="button" className="button button-danger section-action" onClick={clear}>
        Clear recent words
      </button>
    </section>
  );
}
