export function GearIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.3 3.6a1.7 1.7 0 0 1 3.4 0l.2.8c.1.5.5.9 1 1.1l.7.3c.5.2 1 .1 1.4-.2l.6-.5a1.7 1.7 0 0 1 2.4 2.4l-.5.6c-.3.4-.4.9-.2 1.4l.3.7c.2.5.6.9 1.1 1l.8.2a1.7 1.7 0 0 1 0 3.4l-.8.2c-.5.1-.9.5-1.1 1l-.3.7c-.2.5-.1 1 .2 1.4l.5.6a1.7 1.7 0 0 1-2.4 2.4l-.6-.5c-.4-.3-.9-.4-1.4-.2l-.7.3c-.5.2-.9.6-1 1.1l-.2.8a1.7 1.7 0 0 1-3.4 0l-.2-.8c-.1-.5-.5-.9-1-1.1l-.7-.3c-.5-.2-1-.1-1.4.2l-.6.5a1.7 1.7 0 0 1-2.4-2.4l.5-.6c.3-.4.4-.9.2-1.4l-.3-.7c-.2-.5-.6-.9-1.1-1l-.8-.2a1.7 1.7 0 0 1 0-3.4l.8-.2c.5-.1.9-.5 1.1-1l.3-.7c.2-.5.1-1-.2-1.4l-.5-.6a1.7 1.7 0 0 1 2.4-2.4l.6.5c.4.3.9.4 1.4.2l.7-.3c.5-.2.9-.6 1-1.1l.2-.8Z"
      />
      <circle cx="12" cy="12" r="3.1" />
    </svg>
  );
}

export function PlusIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ArrowLeftIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6-6 6 6 6" />
    </svg>
  );
}

export function SwapIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 4 3 8l4 4M3 8h14a4 4 0 0 1 4 4M17 20l4-4-4-4m4 4H7a4 4 0 0 1-4-4" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path strokeLinecap="round" d="m16.5 16.5 4 4" />
    </svg>
  );
}

export function Spinner(props) {
  return <span className="spinner" aria-hidden="true" {...props} />;
}
