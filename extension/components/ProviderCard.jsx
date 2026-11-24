export function ProviderCard({ provider }) {
  if (!provider) return null;
  return (
    <div className="provider-card">
      <strong>{provider.badge}</strong>
      {provider.status === 'loading' && <span>Loading...</span>}
      {provider.status === 'error' && <span>{provider.error}</span>}
      {provider.status === 'done' && provider.text && <p>{provider.text}</p>}
    </div>
  );
}
