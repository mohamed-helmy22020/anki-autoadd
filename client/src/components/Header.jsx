import { Link } from 'react-router-dom';
import { GearIcon } from './Icons.jsx';

const SERVICES = [
  { key: 'libretranslate', label: 'LibreTranslate' },
  { key: 'anki', label: 'Anki' },
];

function HealthIndicator({ health }) {
  return (
    <div className="health" aria-label="Service status">
      {SERVICES.map(({ key, label }) => {
        const service = health[key];
        const state = service == null ? 'checking' : service.ok ? 'ok' : 'down';
        const title =
          service == null
            ? `Checking ${label}…`
            : service.ok
              ? `${label} is connected`
              : service.error || `${label} is unavailable`;

        return (
          <span
            key={key}
            className={`health-item health-${state}`}
            title={title}
            aria-label={title}
          >
            <span className="health-dot" />
            <span className="health-label">{label}</span>
          </span>
        );
      })}
    </div>
  );
}

export default function Header({ health, onOpenSettings }) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="brand" aria-label="Anki Autoadd home">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span className="brand-text">
            Anki <strong>Autoadd</strong>
          </span>
        </Link>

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
