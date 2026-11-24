import { useAnkiSuggestions } from './useAnkiSuggestions.js';

export function AnkiSettings({ draft, update }) {
  const { decks, noteTypes, fields } = useAnkiSuggestions(draft, update);

  return (
    <>
      <label>
        Deck
        <input list="decks" value={draft.deck} onChange={(e) => update({ deck: e.target.value })} />
        <datalist id="decks">{decks.map((deck) => <option key={deck.id ?? deck.name} value={deck.name ?? deck} />)}</datalist>
      </label>

      <label>
        Note type
        <input list="note-types" value={draft.noteType} onChange={(e) => update({ noteType: e.target.value })} />
        <datalist id="note-types">{noteTypes.map((type) => <option key={type.id ?? type.name} value={type.name ?? type} />)}</datalist>
      </label>

      <label>
        Front field
        <input list="fields" value={draft.frontField} onChange={(e) => update({ frontField: e.target.value })} />
      </label>
      <label>
        Back field
        <input list="fields" value={draft.backField} onChange={(e) => update({ backField: e.target.value })} />
        <datalist id="fields">{fields.map((field) => <option key={field} value={field} />)}</datalist>
      </label>

      <label>
        Tags
        <input value={draft.tags} onChange={(e) => update({ tags: e.target.value })} />
      </label>
    </>
  );
}
