import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { CloseIcon, Spinner, SwapIcon } from './Icons.jsx';

function ensureOption(options, code) {
  if (!code || options.some((option) => option.code === code)) return options;
  return [...options, { code, name: code }];
}

export default function SettingsDialog({
  open,
  onClose,
  settings,
  defaults,
  onSave,
  languages,
  decks,
  noteTypes,
}) {
  const [draft, setDraft] = useState(settings);
  const [fields, setFields] = useState([]);
  const [fieldsState, setFieldsState] = useState({ loading: false, error: null });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setDraft(settings);
    setError('');
  }, [open, settings]);

  useEffect(() => {
    if (!open) return undefined;

    const name = draft.noteType.trim();
    if (!name) {
      setFields([]);
      setFieldsState({ loading: false, error: null });
      return undefined;
    }

    let cancelled = false;
    setFieldsState({ loading: true, error: null });

    const timer = setTimeout(() => {
      api
        .getNoteTypeFields(name)
        .then((result) => {
          if (cancelled) return;
          setFields(result.fields);
          setFieldsState({ loading: false, error: null });
        })
        .catch((fetchError) => {
          if (cancelled) return;
          setFields([]);
          setFieldsState({ loading: false, error: fetchError.message });
        });
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, draft.noteType]);

  useEffect(() => {
    if (fields.length === 0) return;

    setDraft((current) => {
      const frontField = fields.includes(current.frontField) ? current.frontField : fields[0];
      const backField = fields.includes(current.backField)
        ? current.backField
        : fields.find((field) => field !== frontField) ?? fields[0];

      if (frontField === current.frontField && backField === current.backField) {
        return current;
      }

      return { ...current, frontField, backField };
    });
  }, [fields]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const update = (key) => (event) => {
    const { value } = event.target;
    setDraft((current) => ({ ...current, [key]: value }));
    setError('');
  };

  const sourceOptions = ensureOption(
    [{ code: 'auto', name: 'Detect language' }, ...languages],
    draft.sourceLang,
  );
  const targetOptions = ensureOption(languages, draft.targetLang);

  const submit = (event) => {
    event.preventDefault();

    const next = {
      sourceLang: draft.sourceLang.trim(),
      targetLang: draft.targetLang.trim(),
      deck: draft.deck.trim(),
      noteType: draft.noteType.trim(),
      frontField: draft.frontField.trim(),
      backField: draft.backField.trim(),
      tags: draft.tags.trim(),
    };

    if (!next.sourceLang || !next.targetLang) {
      setError('Choose both languages.');
      return;
    }
    if (next.sourceLang === next.targetLang) {
      setError('The source and target languages must be different.');
      return;
    }
    if (!next.deck) {
      setError('Deck name is required.');
      return;
    }
    if (!next.noteType) {
      setError('Note type is required.');
      return;
    }
    if (!next.frontField || !next.backField) {
      setError('Both note fields are required.');
      return;
    }
    if (next.frontField === next.backField) {
      setError('The front and back fields must be different.');
      return;
    }

    onSave(next);
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">Preferences</p>
            <h2 id="settings-title">Settings</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close settings">
            <CloseIcon className="icon" />
          </button>
        </div>

        <form className="settings-form" onSubmit={submit}>
          <section className="settings-section">
            <h3>Translation</h3>
            <p className="section-hint">Languages passed to LibreTranslate.</p>

            <div className="language-row">
              <label className="field">
                <span>Translate from</span>
                <select value={draft.sourceLang} onChange={update('sourceLang')}>
                  {sourceOptions.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className="swap-button"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    sourceLang: current.targetLang,
                    targetLang: current.sourceLang,
                  }))
                }
                disabled={draft.sourceLang === 'auto'}
                title={
                  draft.sourceLang === 'auto'
                    ? 'Choose a source language to swap'
                    : 'Swap languages'
                }
                aria-label="Swap languages"
              >
                <SwapIcon className="icon" />
              </button>

              <label className="field">
                <span>Translate to</span>
                <select value={draft.targetLang} onChange={update('targetLang')}>
                  {targetOptions.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="settings-section">
            <h3>Anki</h3>
            <p className="section-hint">Where the new note should go.</p>

            <div className="field-grid">
              <label className="field">
                <span>Deck</span>
                <input
                  list="deck-options"
                  value={draft.deck}
                  onChange={update('deck')}
                  placeholder="Default"
                />
                <datalist id="deck-options">
                  {decks.map((deck) => (
                    <option key={deck.id} value={deck.name} />
                  ))}
                </datalist>
              </label>

              <label className="field">
                <span>Note type</span>
                <input
                  list="note-type-options"
                  value={draft.noteType}
                  onChange={update('noteType')}
                  placeholder="Basic"
                />
                <datalist id="note-type-options">
                  {noteTypes.map((noteType) => (
                    <option key={noteType.id} value={noteType.name} />
                  ))}
                </datalist>
              </label>

              <label className="field">
                <span>Front field</span>
                {fields.length > 0 ? (
                  <select value={draft.frontField} onChange={update('frontField')}>
                    {fields.map((field) => (
                      <option key={field} value={field}>
                        {field}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input value={draft.frontField} onChange={update('frontField')} placeholder="Front" />
                )}
              </label>

              <label className="field">
                <span>Back field</span>
                {fields.length > 0 ? (
                  <select value={draft.backField} onChange={update('backField')}>
                    {fields.map((field) => (
                      <option key={field} value={field}>
                        {field}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input value={draft.backField} onChange={update('backField')} placeholder="Back" />
                )}
              </label>
            </div>

            <label className="field">
              <span>Tags</span>
              <input
                value={draft.tags}
                onChange={update('tags')}
                placeholder="anki-autoadd, chapter-3"
              />
              <small>Comma-separated. Leave empty to add no tags.</small>
            </label>

            {fieldsState.loading && (
              <p className="inline-hint">
                <Spinner /> Loading fields for “{draft.noteType}”…
              </p>
            )}
            {fieldsState.error && (
              <p className="inline-hint inline-hint-error">
                Could not load the fields for this note type. Type the field names manually.
              </p>
            )}
          </section>

          {error && <p className="form-error">{error}</p>}

          <footer className="modal-footer">
            <button
              type="button"
              className="button button-ghost reset-button"
              onClick={() => {
                setDraft({ ...defaults });
                setError('');
              }}
            >
              Reset to defaults
            </button>
            <div className="modal-footer-actions">
              <button type="button" className="button button-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="button button-primary">
                Save settings
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
}
