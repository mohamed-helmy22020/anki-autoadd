# Design overview

Anki Autoadd turns a URL such as `/word/serendipity` into a translation workflow: LibreTranslate
returns a main translation plus alternatives, and any result can be written to Anki through
Anki-Connect.

## Architecture

```mermaid
flowchart LR
  Browser["React client"] -->|"/api/*"| Server["Express server"]
  Server -->|"POST /translate"| LT["LibreTranslate"]
  Server -->|"JSON-RPC /api/v1"| AC["Anki-Connect"]
  AC --> Anki[("Anki")]
```

The browser never talks to LibreTranslate or Anki-Connect directly. The server keeps optional API
keys private and avoids browser CORS/origin problems with Anki-Connect.

## Runtime modes

| Mode | Command | Client | API |
| --- | --- | --- | --- |
| Development | `npm run dev` | Next.js on `:3000`, rewrites `/api` to `:3001` | Express on `:3001` |
| Production | `npm run build && npm start` | `client/dist`, served by Express | Express on `PORT` (default `3000`) |

## Request flows

### Lookup

1. The client reads `:word` from the route and decodes it.
2. `GET /api/translate?q=&source=&target=&alternatives=` calls LibreTranslate.
3. The server trims the main translation, removes blanks/duplicates, and caps alternatives.
4. The client renders one main card, up to three alternative cards, and a manual-translation form.

### Add to Anki

1. The client posts the word, chosen translation, and current settings to `POST /api/anki/notes`.
2. The server validates required strings and builds a note with HTML-escaped field values.
3. It calls `notes.validate`, mapping duplicate notes to HTTP `409` and other issues to `400`.
4. It calls `notes.create` with `duplicates.allow: false` and returns the new note ID.

### Settings

Settings are edited in a dialog, validated in the client, stored under
`anki-autoadd.settings.v1` in `localStorage`, and sent with every add-note request. Server-side
defaults come from `.env` through `GET /api/config`.

## Configuration

Environment variables live in `.env` at the repository root; see `.env.example` for the full list.
They cover the server port, both upstream URLs/API keys, and the first-run translation/Anki
defaults.

## API surface

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/config` | First-run defaults |
| `GET` | `/api/health` | Upstream reachability |
| `GET` | `/api/languages` | LibreTranslate language list |
| `GET` | `/api/translate` | Main translation plus alternatives |
| `GET` | `/api/anki/decks` | Deck names and IDs |
| `GET` | `/api/anki/note-types` | Note type names and IDs |
| `GET` | `/api/anki/note-types/:name/fields` | Field names |
| `POST` | `/api/anki/notes` | Create a note |

Errors are JSON: `{ "error": "message" }`, with optional `details`. Upstream failures surface as
`502`; invalid user input as `400`; duplicates as `409`.

## Documentation map

- [`client.md`](client.md) — React structure and state flow.
- [`server.md`](server.md) — Express structure and upstream clients.
- [`conventions.md`](conventions.md) — file-size rule, naming, tests.
- [`decisions.md`](decisions.md) — why the app is shaped this way.
