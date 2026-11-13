'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';

export function RecentWords({ words, source, target, onClear }) {
  const router = useRouter();
  const { settings } = useApp();

  if (words.length === 0) return null;

  return (
    <div className="recent">
      <span className="recent-label">Recent</span>
      <div className="recent-list">
        {words.map((word) => (
          <button
            key={word}
            type="button"
            className="chip"
            onClick={() => {
              const params = new URLSearchParams({
                source,
                target,
                alternatives: String(settings.alternativesCount),
              });
              router.push(`/sentence/${encodeURIComponent(word)}?${params}`);
            }}
          >
            {word}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="recent-clear"
        onClick={onClear}
        aria-label="Clear recent words"
      >
        Clear
      </button>
    </div>
  );
}
