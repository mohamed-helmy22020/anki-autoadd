import { AddToAnkiButton } from './index.js';
import { CardStatus } from './index.js';

export function ProviderCard({ provider, word, state, onAdd, onEdit, onSave }) {
  if (!provider) return null;
  return (
    <div className="provider-card">
      <strong>{provider.badge}</strong>
      {provider.status === 'loading' && <span>Loading...</span>}
      {provider.status === 'error' && <span>{provider.error}</span>}
      {provider.status === 'done' && provider.text && (
        <>
          <p>{provider.text}</p>
          <AddToAnkiButton state={state} onAdd={() => onAdd(provider.text)} onEdit={() => onEdit(provider.text)} />
          <button onClick={() => onSave(provider.text)}>Save</button>
          <CardStatus state={state} />
        </>
      )}
    </div>
  );
}
