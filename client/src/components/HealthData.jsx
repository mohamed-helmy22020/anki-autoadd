import { fetchHealth } from '../lib/fetchHealthUncached.js';

export default async function HealthData() {
  const health = await fetchHealth();
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `window.__INITIAL_HEALTH__ = ${JSON.stringify(health ?? null)}; window.dispatchEvent(new Event('initial-health'));`,
      }}
    />
  );
}
