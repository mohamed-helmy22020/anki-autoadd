'use client';

function SkeletonCard({ lineClass = '' }) {
  return (
    <div className="translation-card skeleton-card">
      <span className="skeleton skeleton-badge" />
      <span className={`skeleton skeleton-line ${lineClass}`} />
      <span className="skeleton skeleton-button" />
    </div>
  );
}

export function LoadingCards() {
  return (
    <div className="card-grid" aria-hidden="true">
      <SkeletonCard />
      <SkeletonCard lineClass="short" />
      <SkeletonCard lineClass="shorter" />
    </div>
  );
}
