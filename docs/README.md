# Anki Autoadd documentation

Anki Autoadd turns a word or a sentence into an Anki flashcard. You look it up, compare
translations from several providers, edit the wording if you want, and send the result to your
deck through Anki-Connect. The Next.js web client and the Chrome extension are separate clients;
both talk only to the small Express app server in this repository, which proxies translation
services and Anki. The extension works with only the app server running.

These pages are Markdown files in `docs/`. The app renders the same files at
<http://localhost:3000/docs>, so you can read them without leaving the site.

## Start here

| Goal | Page |
| --- | --- |
| Install and run the app for the first time | [Getting started](user-guide/getting-started.md) |
| Look up your first word | [Getting started](user-guide/getting-started.md#your-first-lookup) |
| Fix a service that will not connect | [Troubleshooting](operations/troubleshooting.md) |
| Change ports, URLs, or first-run defaults | [Configuration](reference/configuration.md) |
| Call the HTTP API from a script | [API reference](reference/api.md) |
| Load the browser extension | [Development setup](development/setup.md#chrome-extension) |
| Work on the code | [Development setup](development/setup.md) |

## Using the app

- [Home page](user-guide/home-page.md) — the lookup form, language pair, recent words, and
  service warnings.
- [Sentence and word lookups](user-guide/sentence-lookup.md) — the `/sentence/...` route, picking
  a single word out of a sentence, and the URL parameters.
- [Translations](user-guide/translations.md) — provider cards, alternatives, your own
  translations, and editing a card before it is added.
- [Adding to Anki](user-guide/adding-to-anki.md) — the add button, the state of each card, and
  duplicates.
- [Pending and saved notes](user-guide/pending-and-saved.md) — the offline retry queue and the
  save-for-later list.
- [Settings](user-guide/settings.md) — translation providers, Anki target, speech, and history.
- [Themes and pronunciation](user-guide/themes-and-speech.md) — light/dark mode and the speaker
  buttons.

## Reference

- [Configuration](reference/configuration.md) — environment variables, ports, and the browser
  storage keys the app writes.
- [API reference](reference/api.md) — translation and metadata endpoints with examples.
- [Anki API reference](reference/api-anki.md) — deck, note type, field, and note endpoints.
- [API errors](reference/api-errors.md) — status codes and how the client reacts.
- [Troubleshooting](operations/troubleshooting.md) — symptoms, causes, and fixes.

## Working on the code

- [Development setup](development/setup.md) — install, scripts, tests, and production build.
- [Architecture](development/architecture.md) — the short version of how the pieces fit.

The detailed design documentation lives in [`design/`](design/):

- [`overview.md`](design/overview.md) — architecture, request flows, API surface.
- [`client.md`](design/client.md) — React structure and state flow.
- [`server.md`](design/server.md) — Express routes, services, validation.
- [`conventions.md`](design/conventions.md) — file layout, naming, tests.
- [`decisions.md`](design/decisions.md) — recorded design decisions.
- [`extension.md`](design/extension.md) — extension structure, message flow, and permissions.

Contributor rules, including the mandatory small-files rule, are in
[`../AGENTS.md`](../AGENTS.md).
