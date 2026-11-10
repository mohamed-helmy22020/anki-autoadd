'use client';

import { TranslationCard } from './TranslationCard.jsx';

export function TranslationGrid({
  mainText,
  mainBadge,
  secondary,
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
}) {
  return (
    <div className="card-grid">
      {mainText && (
        <TranslationCard
          text={mainText}
          badge={mainBadge}
          primary
          status={addStates[mainText]}
          lang={lang}
          voiceName={voiceName}
          rate={rate}
          pitch={pitch}
          volume={volume}
          onAdd={onAdd}
          onEdit={onEdit}
        />
      )}

      {secondary && (
        <TranslationCard
          text={secondary.text}
          badge={secondary.badge}
          status={addStates[secondary.text]}
          lang={lang}
          voiceName={voiceName}
          rate={rate}
          pitch={pitch}
          volume={volume}
          onAdd={onAdd}
          onEdit={onEdit}
        />
      )}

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
        />
      ))}
    </div>
  );
}
