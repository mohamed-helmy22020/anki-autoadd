import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadRecentWords } from '../recent.js';
import { SearchIcon } from './Icons.jsx';

function ServiceWarning({ health }) {
  if (health.libretranslate == null && health.anki == null) return null;

  const problems = [];
  if (health.libretranslate && health.libretranslate.ok === false) {
    problems.push({ name: 'LibreTranslate', error: health.libretranslate.error });
  }
  if (health.anki && health.anki.ok === false) {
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

export default function HomePage({ health }) {
  const [value, setValue] = useState('');
  const [recent] = useState(() => loadRecentWords());
  const navigate = useNavigate();

  const submit = (event) => {
    event.preventDefault();
    const word = value.trim();
    if (!word) return;
    navigate(`/word/${encodeURIComponent(word)}`);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LibreTranslate → Anki</p>
          <h1>
            Turn a word into
            <br />
            a flashcard.
          </h1>
          <p className="hero-lead">
            Look up a word, compare a few translations, and send the one you like straight to
            your Anki deck.
          </p>

          <form className="lookup-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="word-input">
              Word to translate
            </label>
            <div className="lookup-field">
              <SearchIcon className="lookup-icon" />
              <input
                id="word-input"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Type a word, e.g. serendipity"
                autoComplete="off"
                autoFocus
                dir="auto"
              />
            </div>
            <button type="submit" className="button button-primary" disabled={!value.trim()}>
              Translate
            </button>
          </form>

          {recent.length > 0 && (
            <div className="recent">
              <span className="recent-label">Recent</span>
              <div className="recent-list">
                {recent.map((word) => (
                  <button
                    key={word}
                    type="button"
                    className="chip"
                    onClick={() => navigate(`/word/${encodeURIComponent(word)}`)}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}

          <ServiceWarning health={health} />
        </div>

        <div className="hero-preview" aria-hidden="true">
          <div className="preview-top">
            <span className="preview-pill">English → Arabic</span>
            <span className="preview-dot" />
          </div>
          <p className="preview-word">serendipity</p>
          <p className="preview-translation" dir="rtl">
            صدفة سعيدة
          </p>
          <div className="preview-alts">
            <span>حسن الحظ</span>
            <span>مصادفة</span>
            <span>سعادة</span>
          </div>
          <div className="preview-action">+ Add to Anki</div>
        </div>
      </section>

      <section className="steps">
        <article className="step">
          <span className="step-number">1</span>
          <h2>Look it up</h2>
          <p>LibreTranslate returns a main translation plus three alternatives.</p>
        </article>
        <article className="step">
          <span className="step-number">2</span>
          <h2>Pick your favourite</h2>
          <p>Add your own wording too if none of the suggestions fit.</p>
        </article>
        <article className="step">
          <span className="step-number">3</span>
          <h2>Send it to Anki</h2>
          <p>One click adds a note to the deck and note type you configured.</p>
        </article>
      </section>
    </>
  );
}
