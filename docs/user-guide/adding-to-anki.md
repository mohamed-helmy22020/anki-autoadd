# Adding to Anki

**Add to Anki** on a card creates one note in your collection using the current settings: deck,
note type, front field, back field, and tags. The footer under the cards always shows the target,
for example *Adding to Default · Basic · Front → Back*.

## What gets sent

The app posts the word, the chosen translation, and the Anki target to the server. The server:

1. Rejects missing or blank values and a front field equal to the back field.
2. Escapes the word and translation so HTML in them is stored as text.
3. Calls Anki-Connect `notes.validate` before creating anything.
4. Reports a duplicate as `409`, other validation problems as `400`, and creates the note otherwise
   with duplicates disallowed.

Decks and note types are never created automatically. If a name does not exist yet, the add fails
with Anki's message; create it in Anki or pick an existing one in Settings.

## Card states

| State | Meaning |
| --- | --- |
| **Add to Anki** | Ready. |
| **Adding…** | The request is in flight; the button is disabled. |
| **Added to Anki** | Created; the note ID is shown under the button. Duplicate protection is not retried. |
| **Already in Anki** | Anki-Connect found an equivalent note (`409`). Nothing was created. |
| **Queued** | Anki or the app server was unreachable, so the note went to the pending queue. |
| **Try again** | The request failed for another reason; the message is shown on the card. |

Each card keeps its own state, so adding one translation does not change the others. Adding from
**Edit & Add** reports errors inside its dialog instead.

## Duplicates

Anki treats a note as a duplicate when the first field matches an existing note in the same note
type. Because the app validates before creating, you get *Already in Anki* instead of a confusing
Anki error, and the duplicate is not queued or retried.

To add the same word twice on purpose, change the front text with **Edit & Add** or adjust the note
type's duplicate rules in Anki.

## When Anki is unavailable

If the app cannot reach Anki-Connect, or the app server itself is down, the add is queued instead
of failing. The card shows **Queued**, a toast confirms it, and the header gains a *pending*
counter. Queued notes are retried automatically when Anki comes back; see
[Pending and saved notes](pending-and-saved.md).

## Tags and HTML

Tags are split on commas, trimmed, and empty entries are dropped. Field values are escaped, so a
word containing `<`, `>`, or `&` is preserved literally and cannot inject markup into your cards.
