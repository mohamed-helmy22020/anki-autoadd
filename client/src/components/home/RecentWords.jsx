import { useNavigate } from 'react-router-dom';

export function RecentWords({ words }) {
  const navigate = useNavigate();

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
            onClick={() => navigate(`/word/${encodeURIComponent(word)}`)}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
