# Sentence and word lookups

Every lookup opens the same route:

```text
/sentence/<text>?source=<code>&target=<code>&alternatives=<n>
```

`<text>` is the word or sentence, URL-encoded. A single word such as `serendipity` is simply a
one-word sentence, so there is no separate word route to remember.

## The page

| Area | What it shows |
| --- | --- |
| **New lookup** | Returns to the home page. |
| Language selects | The current source and target; changing one updates the URL in place. |
| Title | The text you looked up. The speaker button reads it aloud. |
| **Refresh** | Re-runs the translation for this text. |
| Sentence words | One button per word, when the text has more than one word. |
| Cards | The translation results; see [Translations](translations.md). |
| Footer | The deck, note type, and fields the next add will use. |

## Picking a word out of a sentence

For a sentence, each word becomes a button above the cards. Punctuation is stripped except
apostrophes, so `don't` stays one word.

- Click a word to translate only that word. The URL gains `selectedWord=<word>`.
- Click the selected word again to go back to the whole sentence.
- Clicking a different word switches to that word.
- Reloading or sharing the URL keeps the selection, because it is stored in `selectedWord`.

The cards, **Add another translation**, and the Anki add buttons behave the same for a sentence and
a single word; only the text being translated changes.

## URL parameters

| Parameter | Values | Default |
| --- | --- | --- |
| `<text>` (path) | Any word or sentence | — |
| `source` | `auto`, `en`, `ar` | `auto` |
| `target` | `en`, `ar` | Your most recent target, then the configured default (`ar`) |
| `alternatives` | Number of LibreTranslate alternatives | `3` |
| `selectedWord` | One word from the sentence | None (whole sentence) |

The URL is the source of truth. If `source` or `target` is missing or unsupported, the app falls
back to detect-language and your recent target, then rewrites the URL so the pair is explicit.

## When the language pair changes

Changing a select rewrites the URL without leaving the page. The translation reloads for the new
pair, and provider results are cached per text, source, and target, so switching back is instant.

If you change **Number of alternatives** in Settings while a lookup is open, the URL and the
translation update to match.
