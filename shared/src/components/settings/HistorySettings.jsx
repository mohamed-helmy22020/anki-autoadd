'use client';

import { useEffect, useState } from 'react';

export function HistorySettings({ count, onClear, onNotify }) {
  const [current, setCurrent] = useState(count);
  useEffect(() => { setCurrent(count); }, [count]);

  const clear = async () => {
    await onClear?.();
    setCurrent(0);
    onNotify?.('Recent words cleared');
  };

  return (
    <section className="settings-section">
      <h3>History</h3>
      <p className="section-hint">Words you looked up from the home page.</p>

      <div className="field">
        <span>Recent words ({current})</span>
        <button
          type="button"
          className="button button-danger section-action"
          onClick={clear}
          disabled={current === 0}
        >
          Clear recent words
        </button>
      </div>
    </section>
  );
}
