# Themes and pronunciation

## Light and dark mode

The sun/moon button in the header switches themes. The app:

1. Starts with your operating system preference on the first visit.
2. Remembers an explicit choice under `anki-autoadd.theme.v1`.
3. Applies the theme before the page paints, so there is no flash of the wrong colours.
4. Stores the choice on the `<html>` element as `data-theme="light"` or `data-theme="dark"`.

All colours come from CSS tokens, and the dark theme overrides those tokens rather than individual
components, so every page and dialog follows the toggle. The choice is per browser.

## Speaker buttons

Speaker buttons appear next to the lookup title and on each translation card. They use the browser's
built-in speech synthesis; nothing is sent to a server.

- The language comes from the card: the source language for the title, the target language for a
  translation. With *Detect language* selected, the title is read as English.
- **Automatic** voices are chosen by the browser. You can pin a specific voice, rate, pitch, and
  volume in **Settings → Speech**.
- Clicking a speaking button stops playback.
- The button hides itself when the browser cannot synthesize speech for that language, and reports
  failure with a tooltip when a voice errors.
- At volume `0`, clicking explains that sound is muted in Settings instead of playing silently.

Available voices depend on the browser and operating system. Installing more system voices, then
reloading the page, is the usual way to make a language available.
