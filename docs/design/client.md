# Client design

Next.js 16 (App Router). Plain JavaScript with `.jsx` only where JSX appears. No component library.

## Directory map

```text
client/src/
├── app/                    Next.js App Router routes and layouts
├── components/             React components (mostly client components)
├── context/                cross-page client context
├── hooks/                  one hook per file
├── lib/                    server-only helpers (cached data)
├── api/                    fetch wrapper, split per upstream concern
├── settings/               defaults, localStorage, validation, tags
├── storage/                recent-word history
├── styles/                 one CSS concern per file
├── theme/                  light/dark resolution, storage, DOM application
└── utils/                  tiny pure helpers
```

## Composition

`app/layout.jsx` is the server root; `components/AppShell.jsx` owns cross-page state: bootstrap
data, health polling, the toast, and whether the settings dialog is open. It renders `Header`,
the route children, `SettingsDialog`, and the toast.

- `useBootstrap` loads config, languages, decks, and note types with `Promise.allSettled`, merges
  server defaults with `FALLBACK_SETTINGS`, and exposes the current settings.
- `useTheme` resolves the stored/system theme, applies `data-theme` to `<html>`, and persists the
  choice under `anki-autoadd.theme.v1`.
- `useHealth` polls `/api/health` every 30 seconds.
- `useToast` owns the transient success message.

Pages receive what they need as props; there is no global store.

## Lookup pages

`app/sentence/[sentence]/page.jsx` is the only lookup route. `SentenceBody` renders the sentence
as clickable words; selecting a word shows that word's translation, and selecting it again (or
another word) returns to the whole sentence. Both views reuse `WordBody` with
`routeBase="sentence"`; there is no server-side translation pre-fetch.

Translations load progressively: `useTranslation` requests every enabled provider in parallel and
records the word in recent history once one resolves. `deriveWordTranslations` maps each provider
to a `loading`, `done`, or `error` entry, filtered to enabled providers only. `TranslationGrid`
renders a skeleton card per pending provider, the error message inside the failed provider's own
card, and nothing at all for disabled providers. Cards are ordered main provider first, then the
remaining enabled providers, with LibreTranslate and its alternatives last.

## Pending and saved notes

Pending notes (queued Anki additions) and saved notes are managed by `usePendingQueue` and
`useSavedQueue`, with explorers in `components/pending` and `components/saved`.

- `useTranslation` fetches each enabled provider independently and records the word in recent history.
- `useAddNote` owns per-translation add state (`idle`, `loading`, `added`, `duplicate`, `error`).
- `TranslationGrid` renders provider cards, LibreTranslate alternatives, and manually added translations.
- `ManualTranslation` validates locally that a draft is non-empty and not already listed.
- `LoadingCards`, `SkeletonCard`, `TranslationError`, `WordHeader`, and `WordFooter` are presentational.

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
