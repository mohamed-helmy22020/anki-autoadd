'use client';

import { useEffect, useState } from 'react';
import { api } from '../../api/index.js';
import { useDialogLifecycle } from '../../hooks/useDialogLifecycle.js';
import { useNoteTypeFields } from '../../hooks/useNoteTypeFields.js';
import { normalizeDraft, validateSettings } from '../../settings/form.js';
import { alignFields } from '../../utils/alignFields.js';
import { CloseIcon } from '../ui/icons/index.js';
import { AnkiSettings } from './AnkiSettings.jsx';
import { AiSettings } from './AiSettings.jsx';
import { HistorySettings } from './HistorySettings.jsx';
import { SettingsFooter } from './SettingsFooter.jsx';
import { SpeechSettings } from './SpeechSettings.jsx';
import { StorageSettings } from './StorageSettings.jsx';
import { TranslationSettings } from './TranslationSettings.jsx';

export function SettingsDialog({
  open,
  onClose,
  settings,
  defaults,
  onSave,
  onNotify,
}) {
  const [draft, setDraft] = useState(settings);
  const [error, setError] = useState('');
  const [decks, setDecks] = useState([]);
  const [noteTypes, setNoteTypes] = useState([]);
  const { fields, state: fieldsState } = useNoteTypeFields(draft.noteType, open);

  useDialogLifecycle(open, onClose);

  useEffect(() => {
    if (!open) return;
    setDraft(settings);
    setError('');
  }, [open, settings]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    (async () => {
      try {
        const [deckResult, noteTypeResult] = await Promise.all([
          api.getDecks(),
          api.getNoteTypes(),
        ]);
        if (cancelled) return;
        setDecks(deckResult);
        setNoteTypes(noteTypeResult);
      } catch {
        // Leave the lists empty; the inputs still accept typed names.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [open]);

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
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const reset = () => {
    setDraft({ ...defaults });
    setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = normalizeDraft(draft);
    const validationError = validateSettings(next);

    if (validationError) {
      setError(validationError);
      return;
    }

    await onSave(next);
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
          <TranslationSettings draft={draft} onChange={change} />
          <AiSettings draft={draft} onChange={change} />
          <AnkiSettings
            draft={draft}
            decks={decks}
            noteTypes={noteTypes}
            fields={fields}
            fieldsState={fieldsState}
            onChange={change}
          />
          <SpeechSettings draft={draft} onChange={change} />
          <HistorySettings onNotify={onNotify} />
          <StorageSettings onNotify={onNotify} />

          {error && <p className="form-error">{error}</p>}

          <SettingsFooter onReset={reset} onCancel={onClose} />
        </form>
      </div>
    </div>
  );
}
