'use client';

import Link from 'next/link';

export function TranslationError({ word, error, onRetry }) {
  return (
    <div className="error-panel" role="alert">
      <h2>Could not translate “{word}”</h2>
      <p>{error}</p>
      <div className="error-actions">
        <button type="button" className="button button-primary" onClick={onRetry}>
          Try again
        </button>
        <Link href="/" className="button button-ghost">
          Change the word
        </Link>
      </div>
    </div>
  );
}
