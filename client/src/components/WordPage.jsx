import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { parseTags } from '../settings.js';
import { addRecentWord } from '../recent.js';
import { ArrowLeftIcon, PlusIcon, Spinner } from './Icons.jsx';
import TranslationCard from './TranslationCard.jsx';

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function languageName(languages, code) {
  if (code === 'auto') return 'Detected language';
  return languages.find((language) => language.code === code)?.name || code;
}

function LoadingCards() {
  return (
    <div className="card-grid" aria-hidden="true">
      <div className="translation-card skeleton-card">
        <span className="skeleton skeleton-badge" />
        <span className="skeleton skeleton-line" />
        <span className="skeleton skeleton-button" />
      </div>
      <div className="translation-card skeleton-card">
        <span className="skeleton skeleton-badge" />
        <span className="skeleton skeleton-line short" />
        <span className="skeleton skeleton-button" />
      </div>
      <div className="translation-card skeleton-card">
        <span className="skeleton skeleton-badge" />
        <span className="skeleton skeleton-line shorter" />
        <span className="skeleton skeleton-button" />
      </div>
    </div>
  );
}

export default function WordPage({ settings, languages, notify }) {
  const params = useParams();
  const word = safeDecode(params.word ?? '').trim();

  const [state, setState] = useState({ loading: true, data: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const [extras, setExtras] = useState([]);
  const [showManual, setShowManual] = useState(false);
  const [draft, setDraft] = useState('');
  const [manualError, setManualError] = useState('');
  const [addStates, setAddStates] = useState({});

  useEffect(() => {
    setExtras([]);
    setShowManual(false);
    setDraft('');
    setManualError('');
    setAddStates({});
  }, [word]);

  useEffect(() => {
    if (!word) {
      setState({ loading: false, data: null, error: 'No word was provided.' });
      return undefined;
    }

    const controller = new AbortController();
    setState({ loading: true, data: null, error: null });

    api
      .translate({
        word,
        source: settings.sourceLang,
        target: settings.targetLang,
        alternatives: 3,
        signal: controller.signal,
      })
      .then((data) => {
        setState({ loading: false, data, error: null });
        addRecentWord(word);
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ loading: false, data: null, error: error.message });
      });

    return () => controller.abort();
  }, [word, settings.sourceLang, settings.targetLang, attempt]);

  const translations = useMemo(() => {
    if (!state.data) return [];
    return [state.data.translatedText, ...state.data.alternatives];
  }, [state.data]);

  const addTranslation = async (text) => {
    setAddStates((current) => ({ ...current, [text]: { status: 'loading' } }));

    try {
      const created = await api.addNote({
        word,
        translation: text,
        deck: settings.deck,
        noteType: settings.noteType,
        frontField: settings.frontField,
        backField: settings.backField,
        tags: parseTags(settings.tags),
      });

      setAddStates((current) => ({
        ...current,
        [text]: { status: 'added', noteId: created.noteId },
      }));
      notify('Added to Anki');
    } catch (error) {
      setAddStates((current) => ({
        ...current,
        [text]: {
          status: error.status === 409 ? 'duplicate' : 'error',
          message: error.message,
        },
      }));
    }
  };

  const submitManual = (event) => {
    event.preventDefault();
    const value = draft.trim();

    if (!value) {
      setManualError('Type a translation first.');
      return;
    }

    if (translations.some((item) => item === value) || extras.includes(value)) {
      setManualError('That translation is already in the list.');
      return;
    }

    setExtras((current) => [...current, value]);
    setDraft('');
    setManualError('');
    setShowManual(false);
  };

  const sourceLabel =
    settings.sourceLang === 'auto'
      ? state.data?.detectedLanguage?.language
        ? `Detected ${languageName(languages, state.data.detectedLanguage.language)}`
        : 'Auto-detect'
      : languageName(languages, settings.sourceLang);
  const targetLabel = languageName(languages, settings.targetLang);

  return (
    <section className="word-page">
      <Link to="/" className="back-link">
        <ArrowLeftIcon className="icon" />
        New lookup
      </Link>

      <header className="word-header">
        <div>
          <p className="eyebrow">
            {sourceLabel} → {targetLabel}
          </p>
          <h1 className="word-title" dir="auto">
            {word}
          </h1>
        </div>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => setAttempt((value) => value + 1)}
          disabled={state.loading}
        >
          {state.loading ? <Spinner /> : 'Refresh'}
        </button>
      </header>

      {state.loading && <LoadingCards />}

      {!state.loading && state.error && (
        <div className="error-panel" role="alert">
          <h2>Could not translate “{word}”</h2>
          <p>{state.error}</p>
          <div className="error-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => setAttempt((value) => value + 1)}
            >
              Try again
            </button>
            <Link to="/" className="button button-ghost">
              Change the word
            </Link>
          </div>
        </div>
      )}

      {!state.loading && state.data && (
        <>
          <div className="card-grid">
            <TranslationCard
              text={state.data.translatedText}
              badge="Main translation"
              primary
              status={addStates[state.data.translatedText]}
              onAdd={addTranslation}
            />

            {state.data.alternatives.map((alternative, index) => (
              <TranslationCard
                key={`${alternative}-${index}`}
                text={alternative}
                badge={`Alternative ${index + 1}`}
                status={addStates[alternative]}
                onAdd={addTranslation}
              />
            ))}

            {extras.map((extra) => (
              <TranslationCard
                key={extra}
                text={extra}
                badge="Your translation"
                status={addStates[extra]}
                onAdd={addTranslation}
              />
            ))}
          </div>

          <div className="manual-area">
            {showManual ? (
              <form className="manual-card" onSubmit={submitManual}>
                <label htmlFor="manual-translation">Your own translation</label>
                <div className="manual-row">
                  <input
                    id="manual-translation"
                    value={draft}
                    onChange={(event) => {
                      setDraft(event.target.value);
                      setManualError('');
                    }}
                    placeholder="Type the translation you prefer…"
                    dir="auto"
                    autoFocus
                  />
                  <button type="submit" className="button button-primary" disabled={!draft.trim()}>
                    Add
                  </button>
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => {
                      setShowManual(false);
                      setDraft('');
                      setManualError('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
                {manualError && <p className="field-error">{manualError}</p>}
              </form>
            ) : (
              <button
                type="button"
                className="add-another"
                onClick={() => setShowManual(true)}
              >
                <PlusIcon className="icon" />
                Add another translation
              </button>
            )}
          </div>

          <p className="word-footer">
            Adding to <strong>{settings.deck}</strong> · {settings.noteType} ·{' '}
            {settings.frontField} → {settings.backField}
          </p>
        </>
      )}
    </section>
  );
}
