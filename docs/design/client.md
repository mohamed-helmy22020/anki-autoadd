# Client design

React 18 + Vite. Plain JavaScript with `.jsx` only where JSX appears. No component library.

## Directory map

```text
client/src/
├── App.jsx                 composition root
├── main.jsx                React root + router
├── api/                    fetch wrapper, split per upstream concern
├── components/
│   ├── AppRoutes.jsx       route table
│   ├── BootScreen.jsx      pre-settings loading screen
│   ├── NotFound.jsx        404
│   ├── home/               landing page pieces
│   ├── layout/             brand, header, health indicator
│   ├── settings/           settings dialog pieces
│   ├── ui/icons/           one SVG component per file
│   └── word/               translation page pieces
├── hooks/                  one hook per file
├── settings/               defaults, localStorage, validation, tags
├── storage/                recent-word history
├── styles/                 one CSS concern per file
├── theme/                  light/dark resolution, storage, DOM application
└── utils/                  tiny pure helpers
```

## Composition

`App.jsx` owns only cross-page state: bootstrap data, health polling, the toast, and whether the
settings dialog is open. It renders `Header`, `AppRoutes`, `SettingsDialog`, and the toast.

- `useBootstrap` loads config, languages, decks, and note types with `Promise.allSettled`, merges
  server defaults with `FALLBACK_SETTINGS`, and exposes the current settings.
- `useTheme` resolves the stored/system theme, applies `data-theme` to `<html>`, and persists the
  choice under `anki-autoadd.theme.v1`.
- `useHealth` polls `/api/health` every 30 seconds.
- `useToast` owns the transient success message.

Pages receive what they need as props; there is no global store.

## Word page

`components/word/WordPage.jsx` is the only page with data dependencies:

- `useTranslation` fetches the translation and records the word in recent history.
- `useAddNote` owns per-translation add state (`idle`, `loading`, `added`, `duplicate`, `error`).
- `TranslationGrid` renders the main card, alternatives, and manually added translations.
- `ManualTranslation` validates locally that a draft is non-empty and not already listed.
- `LoadingCards`, `TranslationError`, `WordHeader`, and `WordFooter` are presentational.

Each card has its own button and status, so one failed add does not affect the others.

## Settings

`SettingsDialog` keeps a draft copy, validates on submit, and only then calls `onSave`.
`useNoteTypeFields` loads field names for the current note type (debounced 250 ms) and
`alignFields` keeps the chosen front/back fields valid when the note type changes.

Validation lives in `settings/form.js`; storage in `settings/storage.js`; tag parsing in
`settings/tags.js`. All are pure and covered by `client/test/`.

## API layer

`api/request.js` is the single place that knows about `fetch`, JSON parsing, and error shaping.
`api/meta.js`, `api/translation.js`, and `api/anki.js` expose one method per endpoint, and
`api/index.js` merges them into `api`.

## Styling

`styles/tokens.css` defines every themeable colour, shadow, and surface. `styles/theme-dark.css`
overrides those tokens under `[data-theme='dark']`; components never hard-code theme colours.

`styles/index.css` imports the stylesheets in cascade order:

`tokens → theme-dark → base → layout → header → buttons → home-hero → home-preview → home-steps →
word-page → translation-card → manual-translation → word-footer → loading → errors →
modal-shell → settings-form → modal-footer → toast → responsive`.

Add new rules to the file matching the concern. Do not create a second import entry point.
