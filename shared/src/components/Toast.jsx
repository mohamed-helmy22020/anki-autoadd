'use client';

export function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`toast toast-${toast.tone}`} role="status">{toast.message}</div>;
}
