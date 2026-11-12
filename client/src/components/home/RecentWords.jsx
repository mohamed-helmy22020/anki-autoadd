'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';

export function RecentWords({ words }) {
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
                source: settings.sourceLang,
                target: settings.targetLang,
                alternatives: String(settings.alternativesCount),
              });
              router.push(`/sentence/${encodeURIComponent(word)}?${params}`);
            }}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
