'use client';

const SERVICES = [
  { key: 'libretranslate', label: 'LibreTranslate' },
  { key: 'anki', label: 'Anki' },
];

function serviceState(service) {
  if (service == null) return 'checking';
  return service.ok ? 'ok' : 'down';
}

function serviceTitle(service, label) {
  if (service == null) return `Checking ${label}…`;
  if (service.ok) return `${label} is connected`;
  return service.error || `${label} is unavailable`;
}

export function HealthIndicator({ health }) {
  return (
    <div className="health" aria-label="Service status">
      {SERVICES.map(({ key, label }) => {
        const service = health?.[key];
        const title = serviceTitle(service, label);

        return (
          <span
            key={key}
            suppressHydrationWarning
            className={`health-item health-${serviceState(service)}`}
            title={title}
            role="status"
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
