import { useEffect, useState } from 'react';
import { useDialogLifecycle } from '../../hooks/useDialogLifecycle.js';
import { useNoteTypeFields } from '../../hooks/useNoteTypeFields.js';
import { normalizeDraft, validateSettings } from '../../settings/form.js';
import { alignFields } from '../../utils/alignFields.js';
import { CloseIcon } from '../ui/icons/index.js';
import { AnkiSettings } from './AnkiSettings.jsx';
import { SettingsFooter } from './SettingsFooter.jsx';
import { SpeechSettings } from './SpeechSettings.jsx';
import { TranslationSettings } from './TranslationSettings.jsx';

export function SettingsDialog({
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
  const [error, setError] = useState('');
  const { fields, state: fieldsState } = useNoteTypeFields(draft.noteType, open);

  useDialogLifecycle(open, onClose);

  useEffect(() => {
    if (!open) return;
    setDraft(settings);
    setError('');
  }, [open, settings]);

  useEffect(() => {
    if (fields.length === 0) return;

    setDraft((current) => {
      const aligned = alignFields(fields, current.frontField, current.backField);
      if (
        aligned.frontField === current.frontField &&
        aligned.backField === current.backField
      ) {
        return current;
      }
      return { ...current, ...aligned };
    });
  }, [fields]);

  if (!open) return null;

  const change = (key, value) => {
    setError('');

    if (key === 'swap') {
      setDraft((current) => ({
        ...current,
        sourceLang: current.targetLang,
        targetLang: current.sourceLang,
      }));
      return;
    }

    setDraft((current) => ({ ...current, [key]: value }));
  };

  const reset = () => {
    setDraft({ ...defaults });
    setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    const next = normalizeDraft(draft);
    const validationError = validateSettings(next);

    if (validationError) {
      setError(validationError);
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
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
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
          <TranslationSettings draft={draft} languages={languages} onChange={change} />
          <AnkiSettings
            draft={draft}
            decks={decks}
            noteTypes={noteTypes}
            fields={fields}
            fieldsState={fieldsState}
            onChange={change}
          />
          <SpeechSettings draft={draft} onChange={change} />

          {error && <p className="form-error">{error}</p>}

          <SettingsFooter onReset={reset} onCancel={onClose} />
        </form>
      </div>
    </div>
  );
}
