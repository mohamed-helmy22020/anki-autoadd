import { ProviderCard } from './index.js';

export function ProviderResults({ providers, word, addStates, onAdd, onEdit, onSave }) {
  return (
    <div>
      {providers.map((provider) => (
        <ProviderCard
          key={provider.key}
          provider={provider}
          word={word}
          state={addStates?.[provider.text]}
          onAdd={onAdd}
          onEdit={onEdit}
          onSave={onSave}
        />
      ))}
    </div>
  );
}
