'use client';

import { SkeletonCard } from './SkeletonCard.jsx';

export function LoadingCards() {
  return (
    <div className="card-grid">
      <SkeletonCard primary />
      <SkeletonCard />
      <SkeletonCard lineClass="short" />
      <SkeletonCard lineClass="short" />
      <SkeletonCard lineClass="shorter" />
    </div>
  );
}
