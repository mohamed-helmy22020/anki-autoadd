# Pending and saved notes

Two local lists sit between a translation and Anki. **Pending** is an automatic retry queue for
adds that could not reach Anki. **Saved** is a manual list you build with the **Save** button and
process whenever you like. Neither uses the server's storage: both live in your browser.

## Pending notes

A note enters the queue when an add fails because the app server or Anki-Connect is unreachable.
The header then shows a **N pending** badge; click it to open the dialog.

- The queue retries on page load and whenever the Anki health check turns green. It also runs when
  you press **Retry** on an item.
- A note that Anki reports as a duplicate is dropped from the queue, since retrying cannot help.
- Any other failure leaves the note in the queue for the next attempt.
- Every entry can be edited (word and translation), retried, or deleted. Deletion asks for
  confirmation.
- Two entries with the same word and translation are refused, so retries cannot double up.

Queued notes keep the deck, note type, and fields that were active when they were queued, not your
current settings.

## Saved notes

**Save** on any translation card, alternative, or your own translation stores it without contacting
Anki. The header shows a **N saved** badge; click it to open the dialog.

Each saved entry shows the word, translation, deck, note type, and when it was saved. You can:

| Action | Effect |
| --- | --- |
| **Add to Anki** | Creates the note and keeps the entry in the list. |
| **Add & Delete** | Creates the note and removes the entry on success. |
| **Edit** | Changes the word or translation in place. |
| **Delete** | Removes the entry after confirmation. |
| **Add all to Anki** | Processes every entry; successful ones and duplicates are removed. |
| **Clear all** | Empties the list after confirmation. |

If Anki cannot be reached during **Add to Anki** or **Add & Delete**, the note is moved to the
pending queue instead of being lost. **Add & Delete** removes it from saved at that point;
**Add to Anki** leaves it in the list as well.

## Duplicates across lists

A pair is identified by its word and translation. Saving the same pair twice shows *Already saved*
and adds nothing. The same check applies to the pending queue, so a note already waiting for retry
is not queued again.

## Losing the lists

Pending and saved notes are stored per browser and per origin. Clearing site data, using a
different browser, or switching between `localhost` and `127.0.0.1` gives you a different, empty
list. The keys are listed in
[Configuration](../reference/configuration.md#browser-storage).
