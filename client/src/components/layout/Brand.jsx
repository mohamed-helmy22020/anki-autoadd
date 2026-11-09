import { Link } from 'react-router-dom';

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Anki Autoadd home">
      <span className="brand-mark" aria-hidden="true">
        A
      </span>
      <span className="brand-text">
        Anki <strong>Autoadd</strong>
      </span>
    </Link>
  );
}
