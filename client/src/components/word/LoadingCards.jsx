'use client';

function SkeletonCard({ primary = false, lineClass = '' }) {
  return (
    <div className={`translation-card skeleton-card${primary ? ' is-primary' : ''}`}>
      <span className="skeleton skeleton-badge" />
      <span className={`skeleton skeleton-line ${lineClass}${primary ? ' primary' : ''}`} />
      <span className="skeleton skeleton-button" />
    </div>
  );
}

export function LoadingCards() {
  return (
    <div className="card-grid" aria-hidden="true">
      <SkeletonCard primary />
      <SkeletonCard />
      <SkeletonCard lineClass="short" />
      <SkeletonCard lineClass="short" />
      <SkeletonCard lineClass="shorter" />
    </div>
  );
}
