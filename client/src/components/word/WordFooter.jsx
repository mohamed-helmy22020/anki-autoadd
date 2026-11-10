'use client';

export function WordFooter({ settings }) {
  return (
    <p className="word-footer">
      Adding to <strong>{settings.deck}</strong> · {settings.noteType} · {settings.frontField} →{' '}
      {settings.backField}
    </p>
  );
}
