import { TranslationCard } from './TranslationCard.jsx';

export function TranslationGrid({ data, extras, addStates, onAdd }) {
  return (
    <div className="card-grid">
      <TranslationCard
        text={data.translatedText}
        badge="Main translation"
        primary
        status={addStates[data.translatedText]}
        onAdd={onAdd}
      />

      {data.alternatives.map((alternative, index) => (
        <TranslationCard
          key={`${alternative}-${index}`}
          text={alternative}
          badge={`Alternative ${index + 1}`}
          status={addStates[alternative]}
          onAdd={onAdd}
        />
      ))}

      {extras.map((extra) => (
        <TranslationCard
          key={extra}
          text={extra}
          badge="Your translation"
          status={addStates[extra]}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
