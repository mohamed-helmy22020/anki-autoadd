import { GearIcon } from '../ui/icons/index.js';
import { Brand } from './Brand.jsx';
import { HealthIndicator } from './HealthIndicator.jsx';

export function Header({ health, onOpenSettings }) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Brand />

        <div className="header-right">
          <HealthIndicator health={health} />
          <button type="button" className="button button-ghost settings-button" onClick={onOpenSettings}>
            <GearIcon className="icon" />
            <span>Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
