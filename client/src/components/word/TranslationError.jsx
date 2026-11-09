import { Link } from 'react-router-dom';

export function TranslationError({ word, error, onRetry }) {
  return (
    <div className="error-panel" role="alert">
      <h2>Could not translate “{word}”</h2>
      <p>{error}</p>
      <div className="error-actions">
        <button type="button" className="button button-primary" onClick={onRetry}>
          Try again
        </button>
        <Link to="/" className="button button-ghost">
          Change the word
        </Link>
      </div>
    </div>
  );
}
