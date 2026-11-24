'use client';

import { ProviderCard } from './ProviderCard.jsx';
import { TranslationCard } from './TranslationCard.jsx';

export function TranslationGrid({
  providers,
  alternatives,
  extras,
  addStates,
  lang,
  voiceName,
  rate,
  pitch,
  volume,
  onAdd,
  onEdit,
  onSave,
  onDeleteExtra,
  manualTranslation,
}) {
  const cardProps = { addStates, lang, voiceName, rate, pitch, volume, onAdd, onEdit, onSave };

  return (
    <div className="card-grid">
      {providers.map((provider, index) => (
        <ProviderCard
          key={
            provider.status === 'done'
              ? `${provider.text}-${index}`
              : `${provider.key}-${provider.status}`
          }
          provider={provider}
          primary={index === 0}
          {...cardProps}
        />
      ))}

      {alternatives.map((alternative, index) => (
        <TranslationCard
          key={`${alternative}-${index}`}
          text={alternative}
          badge={`Alternative ${index + 1}`}
          status={addStates[alternative]}
          lang={lang}
          voiceName={voiceName}
          rate={rate}
          pitch={pitch}
          volume={volume}
          onAdd={onAdd}
          onEdit={onEdit}
          onSave={onSave}
        />
      ))}

      {extras.map((extra) => (
        <TranslationCard
          key={extra}
          text={extra}
          badge="Your translation"
          status={addStates[extra]}
          lang={lang}
          voiceName={voiceName}
          rate={rate}
          pitch={pitch}
          volume={volume}
          onAdd={onAdd}
          onEdit={onEdit}
          onSave={onSave}
          onDelete={() => onDeleteExtra?.(extra)}
        />
      ))}

      {manualTranslation}
    </div>
  );
}
