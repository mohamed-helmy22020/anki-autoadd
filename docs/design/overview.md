# Design overview

Anki Autoadd turns a word or a sentence into an Anki note: the client asks every enabled provider
for a translation, you pick or edit one, and the server writes it through Anki-Connect.

## Architecture

```mermaid
flowchart LR
  Browser["React client"] -->|"/api/*"| Server["Express server"]
  Server -->|"POST /translate"| LT["LibreTranslate"]
  Server -->|"HTTPS"| Google["Google Translate"]
  Server -->|"npm package"| Bing["Bing Translate"]
  Server -->|"JSON-RPC /api/v1"| AC["Anki-Connect"]
  AC --> Anki[("Anki")]
```

The browser never talks to a translation service or Anki-Connect directly. The server keeps optional
API keys private, avoids browser CORS/origin problems with Anki-Connect, and is the one place that
normalizes errors and escapes note fields.

## Shared workspace

Pure settings, language, translation-derivation, queue, theme and storage logic lives in the
`shared` npm workspace (plain ESM JavaScript) so the web client and the extension cannot
drift. It owns settings defaults and validation, the static language list and provider
language-code mapping, translation derivation and ordering, pending and saved queue
transitions and deduplication, theme rules, and a storage interface with a
`localStorage` adapter (web client) and a `chrome.storage.local` adapter (extension).
Each app keeps its own storage adapter; the shared code stays free of browser globals.

`shared` is also the single source of truth for migrated API helpers, presentational
components/hooks, and design-system styles used by the web client and extension. The web client
imports `shared/styles`; the extension imports shared styles and injects them into its shadow
root. Client-only modules remain where synchronous localStorage behaviour or Next.js/hook/context-
driven state is intentional: client settings/storage/theme adapters, app routes, contexts, hooks,
and stateful client screens/components.

## Runtime modes

| Mode | Command | Client | API |
| --- | --- | --- | --- |
| Development | `npm run dev` | `next dev` on `:3000`, rewrites `/api` to `APP_SERVER_URL` | Express on `PORT` |
| Production | `npm run build && npm start` | `next start` on `:3000`, same rewrite | Express on `PORT` |

Next.js serves the client and handles `/`, `/sentence/[sentence]`, and `/docs` in both modes. Express
serves only `/api`, so the browser always uses one origin and no CORS setup is needed. The Chrome
extension is a second client that calls the Express app server at `APP_SERVER_URL` directly and does
not need the web client; see [`extension.md`](extension.md).

## Request flows

### Lookup

1. The page reads the text, language pair, and alternative count from the URL.
2. The client calls `/api/translate`, `/api/google-translate`, and `/api/bing-translate` in
   parallel, skipping disabled providers.
3. LibreTranslate returns a main translation plus alternatives; the server trims, dedupes, and caps
   them. Google and Bing return one translation each.
4. Each provider fills its own card, and a failure stays inside that card.

### Add to Anki

1. The client posts the word, chosen translation, deck, note type, fields, and tags to
   `POST /api/anki/notes`.
2. The server validates required strings and builds a note with HTML-escaped field values.
3. It calls `notes.validate`, mapping duplicates to HTTP `409` and other issues to `400`.
4. It calls `notes.create` with `duplicates.allow: false` and returns the new IDs.
5. If the server or Anki cannot be reached, the client queues the note locally and retries later.

### Settings

Settings are edited in a dialog, validated in the client, stored under
`anki-autoadd.settings.v1` in `localStorage`, and sent with every add-note request. Server-side
defaults come from `.env` through `GET /api/config`. A user-entered AI key is pasted as
plaintext once, encrypted by the app server, and only the resulting ciphertext is stored in
the browser; the browser never holds an encryption key.

## Configuration

Environment variables live in `.env` at the repository root; see `.env.example` for the full list.
They cover the server port, upstream URLs/API keys, first-run translation/Anki defaults, and
`AI_ENCRYPTION_SECRET` (required to encrypt user-entered AI keys; unset disables AI endpoints).
`APP_SERVER_URL` supplies the extension's build-time app-server URL and matching host permission.
Google and Bing need no configuration.

## API surface

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/config` | First-run defaults |
| `GET` | `/api/health` | Upstream reachability |
| `GET` | `/api/languages` | LibreTranslate language list |
| `GET` | `/api/translate` | LibreTranslate translation plus alternatives |
| `GET` | `/api/google-translate` | Google translation |
| `GET` | `/api/bing-translate` | Bing translation |
| `GET` | `/api/anki/decks` | Deck names and IDs |
| `GET` | `/api/anki/note-types` | Note type names and IDs |
| `GET` | `/api/anki/note-types/:name/fields` | Field names |
| `POST` | `/api/anki/notes` | Create a note |
| `POST` | `/api/ai-key/encrypt` | Encrypt a user-entered AI key |
| `GET\|POST` | `/api/ai-models` | List AI models for configured provider |
| `GET\|POST` | `/api/ai-translate` | AI translation |

Errors are JSON: `{ "error": "message" }`, with optional `details`. Upstream failures surface as
`502`; invalid user input as `400`; duplicates as `409`.

## Documentation

The guides in [`../README.md`](../README.md) are the user-facing documentation, and the same
Markdown is rendered in the app at `/docs`. The design pages below stay next to the code:

- [`client.md`](client.md) — React structure and state flow.
- [`server.md`](server.md) — Express structure and upstream clients.
- [`conventions.md`](conventions.md) — file-size rule, naming, tests.
- [`decisions.md`](decisions.md) — why the app is shaped this way.
- [`extension.md`](extension.md) — extension structure, message flow and permissions.
