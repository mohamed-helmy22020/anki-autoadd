import { fetchHealth } from '../lib/fetchHealthUncached.js';
import { HealthBootstrap } from './HealthBootstrap.jsx';

export default async function HealthData() {
  const health = await fetchHealth();
  return <HealthBootstrap health={health} />;
}
