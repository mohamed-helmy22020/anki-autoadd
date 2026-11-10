'use client';

export function ServiceWarning({ health }) {
  if (health.libretranslate == null && health.anki == null) return null;

  const problems = [];
  if (health.libretranslate?.ok === false) {
    problems.push({ name: 'LibreTranslate', error: health.libretranslate.error });
  }
  if (health.anki?.ok === false) {
    problems.push({ name: 'Anki-Connect', error: health.anki.error });
  }

  if (problems.length === 0) return null;

  return (
    <div className="service-warning" role="status">
      <strong>Heads up.</strong>{' '}
      {problems.map((problem, index) => (
        <span key={problem.name}>
          {index > 0 && ' '}
          {problem.name} is not responding
          {problem.error ? ` — ${problem.error}` : '.'}
        </span>
      ))}
    </div>
  );
}
