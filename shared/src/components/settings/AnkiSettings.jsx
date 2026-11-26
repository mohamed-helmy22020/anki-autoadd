'use client';

import { Spinner } from '../icons/index.js';
import { FieldSelect } from './FieldSelect.jsx';

export function AnkiSettings({
  draft,
  decks,
  noteTypes,
  fields,
  fieldsState,
  onChange,
}) {
  return (
    <section className="settings-section">
      <h3>Anki</h3>
      <p className="section-hint">Where the new note should go.</p>

      <div className="field-grid">
        <label className="field">
          <span>Deck</span>
          <input
            list="deck-options"
            autoComplete="on"
            value={draft.deck}
            onChange={(event) => onChange('deck', event.target.value)}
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
            autoComplete="on"
            value={draft.noteType}
            onChange={(event) => onChange('noteType', event.target.value)}
            placeholder="Basic"
          />
          <datalist id="note-type-options">
            {noteTypes.map((noteType) => (
              <option key={noteType.id} value={noteType.name} />
            ))}
          </datalist>
        </label>

        <FieldSelect
          label="Front field"
          value={draft.frontField}
          fields={fields}
          onChange={(value) => onChange('frontField', value)}
          placeholder="Front"
        />

        <FieldSelect
          label="Back field"
          value={draft.backField}
          fields={fields}
          onChange={(value) => onChange('backField', value)}
          placeholder="Back"
        />
      </div>

      <label className="field">
        <span>Tags</span>
        <input
          value={draft.tags}
          onChange={(event) => onChange('tags', event.target.value)}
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
  );
}
