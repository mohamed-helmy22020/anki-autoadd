# Decisions

Short records of choices that shape the code. Add a new entry instead of silently reversing one.

## Server-side proxy

**Decision:** the browser talks only to the Express server; the server calls LibreTranslate, Google,
Bing, and Anki-Connect.

**Why:** API keys stay private, browser CORS is irrelevant, and Anki-Connect origin restrictions can
remain enabled. It also gives one place to normalize errors and escape note fields.

## Anki-Connect v1 JSON-RPC

**Decision:** use `POST /api/v1` with JSON-RPC 2.0 methods (`decks.list`, `noteTypes.list`,
`noteTypes.get`, `notes.validate`, `notes.create`).

**Why:** it is the supported API for new integrations, has typed records and structured errors, and
requires Anki 26.08+. The legacy action API at `/` is intentionally unused.

## Validate before create

**Decision:** call `notes.validate` first, then `notes.create` with `duplicates.allow: false`.

**Why:** validation distinguishes duplicates from field/deck problems, letting the UI show
*Already in Anki* (HTTP `409`) instead of a generic failure. `allow: false` is a second guard
against races.

## Multiple translation providers

**Decision:** query LibreTranslate, Google, and Bing independently and render one card per enabled
provider, with a configurable main provider.

**Why:** no single engine gives the wording a learner wants, and one slow or blocked provider should
not break a lookup. Independent requests mean independent failures; disabling a provider simply
removes its card and request.

## No automatic deck creation

**Decision:** a missing deck is an error; the app never creates decks.

**Why:** silently creating decks would scatter notes across unintended collections. The settings
dialog lists existing decks and still allows typing a name.

## Settings in localStorage

**Decision:** language, deck, note type, fields, tags, provider choices, and speech values live under
`anki-autoadd.settings.v1`; `.env` only supplies first-run defaults via `/api/config`.

**Why:** settings are per-browser and need no server database. The server stays stateless and
restart-safe.

## Client-side queues

**Decision:** notes that cannot reach Anki are queued in `localStorage`
(`anki-autoadd.pending.v1`), and "save for later" lives in `anki-autoadd.saved.v1`.

**Why:** Anki-Connect is often unavailable when Anki is closed, and a failed add should not lose the
translation. A browser-side queue needs no database, survives reloads, retries when health recovers,
and keeps the server stateless. The trade-off is that queues are per browser and are lost with site
data.

## Manual translations in localStorage

**Decision:** translations the user adds by hand are stored under `anki-autoadd.extras.v1`, keyed
by word + source + target, in `localStorage` rather than IndexedDB.

**Why:** the payload is a few short strings per word, and the lookup needs them synchronously
while rendering. `localStorage` keeps that simple; IndexedDB only pays off for large records,
binary data, or queries.

## Plain JavaScript, no TypeScript

**Decision:** the client and server are plain ESM JavaScript.

**Why:** the app is small, and the original build was JS. Type safety comes from small pure modules
and tests rather than a compiler step. Revisit only with a full migration, not piecemeal.

## Small-file architecture

**Decision:** aggressively split modules, components, hooks, routes, services, and stylesheets.

**Why:** small files are easier for humans and agents to navigate, review, and replace. The cost is
more files and barrels, which is acceptable at this size. The rule is enforced in `AGENTS.md` and
`conventions.md`.

## Theme

**Decision:** light and dark themes are CSS-token swaps driven by `data-theme` on `<html>`.

**Why:** every colour already flowed through custom properties, so a dark theme only needs token
overrides. The header toggle starts from `prefers-color-scheme`, then persists an explicit choice
under `anki-autoadd.theme.v1`. `ThemeScript` inserts a small bootstrap script with
`useServerInsertedHTML`, so the theme is applied before the page paints without a client-rendered
script warning.

## Next.js serves the production build

**Decision:** `npm start` runs `next start` on port `3000` and the Express API at `APP_SERVER_URL`
(`PORT` `5011` by default); Next rewrites `/api` to the API, exactly as in development.

**Why:** one origin for the browser, so no CORS configuration and no duplicated proxy rules. Next
keeps ownership of routing, assets, and the prerendered pages, while Express stays a small JSON API.
Development and production use the same ports and the same rewrite, so port mistakes surface
locally rather than in production.

## Documentation in Markdown

**Decision:** the user documentation lives as Markdown under `docs/`, and the app renders it at
`/docs` instead of keeping a second copy in JSX.

**Why:** Markdown stays readable in the repository and on the code host, and a single source cannot
drift from the UI. A small manifest (`client/src/docs/sections.js`) supplies navigation; the loader
reads files at build time and maps relative `.md` links onto `/docs` routes.

## Shared workspace

**Decision:** pure settings, language, translation-derivation, queue, theme and storage logic
lives in a `shared` npm workspace imported by both the web client and the extension.

**Why:** a single implementation keeps the two clients from drifting. Each app keeps its own
storage adapter, so neither is forced into the other's storage model. See
`docs/adr/0001-server-side-ai-key-encryption.md`,
`docs/adr/0002-extension-permissions-and-framework.md`, and
`docs/adr/0003-ai-proxy-relocation.md`.

## AI key handling

**Decision:** a user-entered AI key may be pasted in a browser, but the browser stores only
server-produced ciphertext and never an encryption key; the app server encrypts and decrypts
with a secret from `.env`.

**Why:** this lets users supply their own AI credentials without exposing plaintext or an
encryption key to browser storage. See ADR 0001.
