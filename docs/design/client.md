# Client design

Next.js 16 (App Router). Plain JavaScript with `.jsx` only where JSX appears. No component library.

## Directory map

```text
client/src/
├── app/                    routes and layouts (`/`, `/sentence/[sentence]`, `/docs`)
├── components/             React components (mostly client components)
│   └── docs/               docs index, sidebar, and page layout
├── context/                cross-page client context
├── docs/                   documentation manifest, Markdown loader, link mapping
├── hooks/                  one hook per file
├── lib/                    server-only helpers (cached data)
├── settings/               client-only localStorage settings adapter
├── storage/                recent, pending, and saved lists
└── theme/                  light/dark resolution, storage, DOM application
```

## Shared workspace

`shared` is the single source of truth for migrated pure helpers and presentational components.
The web client imports settings/language/derivation helpers and the API layer from `shared/*`,
and renders migrated translation/settings/language/theme UI from `shared/components`. The shared
dialog lifecycle hook lives in `shared/hooks`.

Superseded client copies of those migrated modules were removed in the contract step (#10).
Modules intentionally remain client-side when they own synchronous localStorage behaviour, Next.js
app/framework concerns, or hook/context-driven state: `client/src/settings/storage.js`, the
`client/src/storage/**` and `client/src/theme/**` adapters, `client/src/app/**`, `client/src/context/**`,
`client/src/hooks/**`, and stateful client components/screens such as `AppShell`, `BootScreen`,
docs/home/pending/saved/sentence layouts, `WordBody`/`WordFooter`/`TranslationError`, and the
settings dialog screens that load from client storage.

## Composition

`app/layout.jsx` is the server root: it loads the cached config, prefetches health data, mounts
`ThemeScript` (which inserts the pre-paint theme bootstrap), and wraps everything in `AppShell`. `AppShell` owns cross-page state: bootstrap
data, health polling, the shared toast, the settings dialog, and the pending and saved queues. It renders
`Header`, the route children, and the dialogs. `HeaderSearch` gives every page the same lookup field
as the home page.

- `useBootstrap` merges server defaults with `FALLBACK_SETTINGS`, prefers stored settings, and
  exposes the current settings. Languages are static (`settings/languages.js`) and are not fetched
  from LibreTranslate.
- `useLanguageParams` resolves the lookup pair from the URL, falling back to detect-language and the
  most recent target (`anki-autoadd.recentTarget.v1`), then writes the resolved pair back to the URL.
- `HeaderSearch` shows the current sentence on sentence routes, uses the current URL pair when one
  is present, and otherwise falls back to the last-used source and target from `localStorage`;
  submitting pushes the same `/sentence/...` route as the home form.
- `useTheme` resolves the stored/system theme, applies `data-theme` to `<html>`, and persists the
  choice under `anki-autoadd.theme.v1`.
- Health polls `/api/health` every 10 seconds, after the server-side prefetch.
- Shared `useToast` owns the transient message and is reused by the extension.

Pages receive what they need as props; there is no global store.

## Lookup pages

`app/sentence/[sentence]/page.jsx` is the only lookup route. `SentenceHeaderClient` shows the
source/target `<select>`s; changing them updates the URL. The home page's `LookupForm` uses the same
`LanguageSelects` component and starts a lookup with the chosen pair. `SentenceBody` renders the
sentence as clickable words; selecting a word shows that word's translation, and selecting it again
returns to the whole sentence. Both views reuse `WordBody` with `routeBase="sentence"`; there is no
server-side translation pre-fetch.

Language state lives in the URL: `useLanguageParams` defaults a missing source to `auto` and a
missing/unsupported target to the most recent target, and replaces the URL so the pair is always
explicit. Provider caches are keyed by `q` + source + target, so the same word in different pairs
is cached separately. Recent words are stored with their source/target and filtered to the pair
shown on the home page. The Settings dialog's History section clears the whole list.

Translations load progressively: `useTranslation` requests every enabled provider in parallel and
records the word in recent history once one resolves. `deriveWordTranslations` maps each provider
to a `loading`, `done`, or `error` entry, filtered to enabled providers only. `TranslationGrid`
renders a skeleton card per pending provider, the error message inside the failed provider's own
card, and nothing at all for disabled providers. Cards are ordered main provider first, then the
remaining enabled providers, with LibreTranslate and its alternatives last.

## Pending and saved notes

Pending notes (queued Anki additions) and saved notes are managed by `usePendingQueue` and
`useSavedQueue`, with explorers in `components/pending` and `components/saved`. Both lists are
plain `localStorage` arrays; the queues retry against `/api/anki/notes` and drop duplicates.

- `useAddNote` owns per-translation add state (`idle`, `loading`, `added`, `duplicate`, `error`,
  `queued`) and enqueues on `0`/`502`.
- `TranslationCard` renders **Add to Anki**, **Edit & Add**, and **Save**; `ManualTranslation`
  renders the last grid card, opens an inline card form, and validates locally that a draft is
  non-empty and not already listed. Added translations persist in `anki-autoadd.extras.v1` per
  word + source + target, so they reappear for the same pair.
- `LoadingCards`, `SkeletonCard`, `TranslationError`, `WordHeader`, and `WordFooter` are
  presentational.

Each card has its own button and status, so one failed add does not affect the others.

## Settings

`SettingsDialog` keeps a draft copy, validates on submit, and only then calls `onSave`.
`useNoteTypeFields` loads field names for the current note type (debounced 250 ms) and
`alignFields` keeps the chosen front/back fields valid when the note type changes.

Validation, defaults, tag parsing, and AI presets live in `shared/settings`; the client keeps only
`settings/storage.js` as the synchronous localStorage adapter. Pure shared behaviour is covered by
`shared/test/`; client tests cover client-only storage/theme behaviour.

## Documentation route

`app/docs/page.jsx` lists every page from `src/docs/sections.js`. `app/docs/[slug]/page.jsx`
prerenders one page per manifest entry: `loadDoc` reads the Markdown from the repository `docs/`
directory at build time, and `Markdown` renders it with `react-markdown` + `remark-gfm`. Relative
links between Markdown files are mapped to `/docs/<slug>` routes by `resolveHref`, and headings get
anchor ids so deep links work. Adding a documentation page means adding Markdown under `docs/` and
one manifest entry; nothing is duplicated in JSX.

## API layer

The client uses the shared API layer from `shared/api`. It provides the fetch wrapper, request
helpers, and endpoint methods used by the web client and extension. `next.config.js` loads the root
`.env`, exposes `APP_SERVER_URL` to server-side helpers, and rewrites `/api` to that URL.

## Styling

The design system lives in `shared/src/styles/` and is imported by the web client as
`shared/styles`. `tokens.css` defines themeable colours, shadows, and surfaces;
`theme-dark.css` overrides tokens under `[data-theme='dark']`.

`shared/src/styles/index.css` imports stylesheets in cascade order:

`tokens → theme-dark → base → layout → header → header-search → buttons → home-hero → home-preview → home-steps →
word-page → sentence → card-grid → translation-card → badges → translation-text → add-button →
card-status → manual-translation → word-footer → loading → errors → modal-shell → settings-section →
settings-language-row → settings-field → settings-provider → settings-hint → modal-footer → pending →
toast → docs-layout → docs-typography → responsive-home → responsive-header → responsive-word →
responsive-manual → responsive-settings-form → responsive-modal → responsive-docs → motion`.

Add new rules to the matching concern file in `shared/src/styles/`. Each responsive override lives
in the `responsive-<area>.css` file for that area, and `motion.css` always comes last.
