# Translations

A lookup asks every enabled provider at once and shows one card per provider. A provider that is
slow or broken never blocks the others: each card loads, fails, or succeeds on its own.

## Providers

| Provider | Card | Alternatives |
| --- | --- | --- |
| LibreTranslate | Main translation | Up to five, set in Settings |
| Google Translate | Main translation | None |
| Bing Translate | Main translation | None |
| AI Translate | Main translation | None |

Enable or disable each provider in **Settings → Translation**. The chosen **Main translation
provider** is shown first; the remaining enabled providers follow, and LibreTranslate's
alternatives come last. At least one provider must stay enabled.

If you disable the provider that currently supplies a card, that card disappears rather than
showing stale text. AI translations are cached for seven days, so repeating the same lookup with
the same service, model, and language pair does not call the provider again.

Every successful translation is also cached in your browser for seven days, so revisiting a word
with the same language pair and settings is instant and does not contact the server again.

## Cards

Each card shows its provider badge, the translation, and the same actions:

- **Speaker** — reads the translation aloud. See [Themes and pronunciation](themes-and-speech.md).
- **Add to Anki** — creates the note immediately. See [Adding to Anki](adding-to-anki.md).
- **Edit & Add** — opens a small dialog with Front and Back fields pre-filled from the word and
  this translation. Change either, then **Add to Anki** in the dialog. Useful when the source text
  also needs a tweak.
- **Save** — keeps the pair for later without contacting Anki.

While a provider is loading, its card is a skeleton. If it fails, the error message appears inside
that provider's card and the other cards keep working.

## Alternatives

LibreTranslate's alternative translations are cleaned up on the server: the main translation and
duplicates are removed, and the list is capped at the number you configured, between `0` and `5`.

Alternatives appear as their own cards, after the provider cards, with the LibreTranslate badge.
Changing **Number of alternatives** in Settings re-requests the translation for the open lookup.

## Your own translation

Choose **Add another translation** below the cards to write a translation yourself. The form
rejects blank text and anything already on screen, then adds a card for your wording. That card
behaves like any other: you can add it to Anki, edit it first, or save it.

This is the fallback when no provider gives the wording you want; nothing is sent to Anki until
you press an add button.

## Order of what you see

The grid builds from the enabled providers only, so the number of cards changes with your
settings. Skeleton cards are replaced in place when a response arrives, keeping the order stable
while the page loads.
