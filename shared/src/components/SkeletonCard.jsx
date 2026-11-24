'use client';

export function SkeletonCard({ badge, badgeClass = 'badge', primary = false, lineClass = '' }) {
  return (
    <div className={`translation-card skeleton-card${primary ? ' is-primary' : ''}`} aria-hidden="true">
      {badge ? (
        <span className={`${badgeClass}${primary ? ' badge-primary' : ''}`}>{badge}</span>
      ) : (
        <span className="skeleton skeleton-badge" />
      )}
      <span className={`skeleton skeleton-line ${lineClass}${primary ? ' primary' : ''}`} />
      <span className="skeleton skeleton-button" />
    </div>
  );
}
