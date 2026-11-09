import { Link } from 'react-router-dom';
import { ArrowLeftIcon, Spinner } from '../ui/icons/index.js';

export function WordHeader({ word, sourceLabel, targetLabel, loading, onRefresh }) {
  return (
    <>
      <Link to="/" className="back-link">
        <ArrowLeftIcon className="icon" />
        New lookup
      </Link>

      <header className="word-header">
        <div>
          <p className="eyebrow">
            {sourceLabel} → {targetLabel}
          </p>
          <h1 className="word-title" dir="auto">
            {word}
          </h1>
        </div>
        <button
          type="button"
          className="button button-ghost"
          onClick={onRefresh}
          disabled={loading}
        >
          {loading ? <Spinner /> : 'Refresh'}
        </button>
      </header>
    </>
  );
}
