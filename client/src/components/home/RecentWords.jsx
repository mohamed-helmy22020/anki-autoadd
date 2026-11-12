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
              const isSentence = word.trim().split(/\s+/).length > 1;
              const base = isSentence ? '/sentence' : '/word';
              const params = new URLSearchParams({
                source: settings.sourceLang,
                target: settings.targetLang,
                alternatives: String(settings.alternativesCount),
              });
              router.push(`${base}/${encodeURIComponent(word)}?${params}`);
            }}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
