'use client';

import { useRouter } from 'next/navigation';

export function RecentWords({ words }) {
  const router = useRouter();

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
            onClick={() => router.push(`/word/${encodeURIComponent(word)}`)}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
