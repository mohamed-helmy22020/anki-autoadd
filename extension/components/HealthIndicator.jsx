export function HealthIndicator({ health }) {
  const libre = health?.libretranslate?.ok;
  const anki = health?.anki?.ok;
  return (
    <div>
      <span>LibreTranslate: {libre ? 'ok' : 'down'}</span>
      <span>Anki: {anki ? 'ok' : 'down'}</span>
    </div>
  );
}
