'use client';

import { TranslationCard } from './TranslationCard.jsx';
import { SkeletonCard } from './SkeletonCard.jsx';

export function ProviderCard({
  provider,
  primary = false,
  addStates,
  lang,
  voiceName,
  rate,
  pitch,
  volume,
  onAdd,
  onEdit,
  onSave,
}) {
  if (provider.status === 'loading') {
    return <SkeletonCard badge={provider.badge} badgeClass={provider.badgeClass} primary={primary} />;
  }

  if (provider.status === 'error') {
    return (
      <TranslationCard
        badge={provider.badge}
        badgeClass={provider.badgeClass}
        primary={primary}
        error={provider.error}
      />
    );
  }

  return (
    <TranslationCard
      text={provider.text}
      badge={provider.badge}
      badgeClass={provider.badgeClass}
      primary={primary}
      status={addStates[provider.text]}
      lang={lang}
      voiceName={voiceName}
      rate={rate}
      pitch={pitch}
      volume={volume}
      onAdd={onAdd}
      onEdit={onEdit}
      onSave={onSave}
    />
  );
}
