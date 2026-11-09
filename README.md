<p align="center">
  <img src="docs/logo.svg" alt="Anki Autoadd" width="96" height="96" />
</p>

<h1 align="center">Anki Autoadd</h1>

<p align="center">
  Look up a word with LibreTranslate, pick the translation you like, and send it to Anki.
</p>

<p align="center">
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white" alt="Node.js 20+" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/react-18-61dafb?logo=react&logoColor=black" alt="React 18" /></a>
  <a href="https://vitejs.dev"><img src="https://img.shields.io/badge/vite-6-646cff?logo=vite&logoColor=white" alt="Vite 6" /></a>
  <a href="https://libretranslate.com"><img src="https://img.shields.io/badge/LibreTranslate-self--hosted-1565c0" alt="LibreTranslate" /></a>
  <a href="https://git.sr.ht/~foosoft/anki-connect"><img src="https://img.shields.io/badge/Anki--Connect-v1-2e6da4" alt="Anki-Connect v1" /></a>
</p>

Anki Autoadd is a small self-hosted web app for language learners. Open a URL such as
`http://localhost:3000/word/serendipity`, get a main translation plus three alternatives from
LibreTranslate, then add any of them to an Anki deck with one click. It also lets you write your
own translation when none of the suggestions fit.

The React client talks only to a small Express server. The server proxies LibreTranslate and
Anki-Connect, which keeps API keys on the server and avoids browser CORS/origin restrictions with
Anki-Connect.

```mermaid
flowchart LR
  Browser["React client<br/>localhost:3000"] -->|"/api/*"| Server["Express server<br/>localhost:3000"]
  Server -->|"POST /translate"| LT["LibreTranslate<br/>localhost:5000"]
  Server -->|"JSON-RPC /api/v1"| AC["Anki-Connect<br/>localhost:8765"]
  AC --> Anki[("Anki")]
```

## Features

- **URL-driven lookup** — `/word/:word` translates the word in the URL, so lookups can be
  bookmarked or opened from a browser search shortcut.
- **Main translation + three alternatives** — powered by LibreTranslate's `alternatives` option.
- **Add your own translation** — a fourth, editable card appears when you want different wording.
- **One-click Anki cards** — each translation has an *Add to Anki* button. Success, duplicate, and
  error states are shown on the card.
- **Configurable languages** — source and target language selects, including auto-detect.
- **Configurable Anki target** — deck, note type, front/back fields, and tags.
- **Duplicate protection** — notes are validated before creation; an existing card returns a clear
  *Already in Anki* state instead of creating a duplicate.
- **Persistent preferences** — settings live in `localStorage`; server-side defaults come from `.env`.
- **Light and dark themes** — the header toggle starts with your system theme and remembers your
  choice after you switch.
- **Service health** — the header shows whether LibreTranslate and Anki-Connect are reachable.
- **Responsive UI** — works on desktop and mobile.
- **Pronunciation** — speaker buttons read the word and each translation aloud using the browser's
  speech synthesis.

## Requirements

- Node.js 20 or newer
- A running [LibreTranslate](https://libretranslate.com) instance (default `http://localhost:5000`)
- Anki desktop with [Anki-Connect](https://git.sr.ht/~foosoft/anki-connect) installed and enabled
  (default `http://localhost:8765`)

> [!IMPORTANT]
> This app targets the Anki-Connect **v1 JSON-RPC API** at `/api/v1` (see
> [`API_V1.md`](https://git.sr.ht/~foosoft/anki-connect/tree/master/API_V1.md)). That API requires
> Anki 26.08 or newer and a recent Anki-Connect build. The legacy API at `/` is not used.

## Quick start

```bash
git clone <your-repository-url> anki-autoadd
cd anki-autoadd
npm install
cp .env.example .env
npm run dev
```

Open <http://localhost:3000> and type a word. In development, Vite serves the React app on port
`3000` and proxies `/api` to the Express server on port `3001`.

Make sure the services are running before you start:

```bash
# LibreTranslate (example with Docker)
docker run -d --name libretranslate -p 5000:5000 libretranslate/libretranslate

# Anki-Connect is an Anki add-on: keep Anki open and the add-on enabled.
```

The header shows a green dot next to each service once it is reachable.

## Production build

```bash
npm run build
npm start
```

`npm start` serves the built client and the API from a single Express server on `PORT` (default
`3000`). Open <http://localhost:3000/word/hello>.

> [!NOTE]
> `npm run dev` uses two ports (Vite `3000`, API `3001`). `npm start` uses one port (`3000` by
> default) because Express serves `client/dist` itself.

## Usage

1. Open the home page and type a word, or navigate directly to
   `http://localhost:3000/word/<word>`.
2. Review the main translation and the three alternatives returned by LibreTranslate.
3. Click **Add to Anki** on the card you want.
4. Click **Add another translation** to type your own wording and add that instead.
5. Open **Settings** to change the languages, deck, note type, fields, or tags.
6. Use the sun/moon button in the header to switch between light and dark themes.

Each card tracks its own state:

| State | Meaning |
| --- | --- |
| *Add to Anki* | Ready to create a note |
| *Adding…* | The request is in flight |
| *Added to Anki* | Note created; the note ID is shown |
| *Already in Anki* | Anki-Connect found a matching note (HTTP `409`) |
| *Try again* | The request failed; the error message is shown |

Settings are stored in the browser, so different browsers can use different decks and languages.
The first visit uses the defaults from `.env`.

## Configuration

Copy `.env.example` to `.env` and adjust as needed. The server reads the file at the repository
root, even when it is started from the `server/` workspace.

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | Port for the production Express server |
| `LIBRETRANSLATE_URL` | `http://localhost:5000` | LibreTranslate base URL |
| `LIBRETRANSLATE_API_KEY` | *(empty)* | API key for hosted LibreTranslate instances |
| `ANKI_CONNECT_URL` | `http://localhost:8765` | Anki-Connect base URL |
| `ANKI_CONNECT_API_KEY` | *(empty)* | API key configured in Anki-Connect |
| `DEFAULT_SOURCE_LANG` | `en` | Default source language code |
| `DEFAULT_TARGET_LANG` | `ar` | Default target language code |
| `DEFAULT_DECK` | `Default` | Default Anki deck name |
| `DEFAULT_NOTE_TYPE` | `Basic` | Default Anki note type |
| `DEFAULT_FRONT_FIELD` | `Front` | Note type field that receives the word |
| `DEFAULT_BACK_FIELD` | `Back` | Note type field that receives the translation |
| `DEFAULT_TAGS` | `anki-autoadd` | Comma-separated tags for new notes |

The language selects are populated from LibreTranslate's `/languages` endpoint, so the available
languages match your instance. Decks and note types are populated from Anki-Connect; you can still
type a custom name into either field.

## API

The client uses these endpoints. They are also useful from scripts.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/config` | Default settings from `.env` |
| `GET` | `/api/health` | Reachability of LibreTranslate and Anki-Connect |
| `GET` | `/api/languages` | LibreTranslate language list |
| `GET` | `/api/translate?q=&source=&target=&alternatives=` | Main translation plus alternatives |
| `GET` | `/api/anki/decks` | Deck names and IDs |
| `GET` | `/api/anki/note-types` | Note type names and IDs |
| `GET` | `/api/anki/note-types/:name/fields` | Field names for one note type |
| `POST` | `/api/anki/notes` | Create a note in Anki |

### Translate a word

```bash
curl 'http://localhost:3000/api/translate?q=run&source=en&target=ar&alternatives=3'
```

```json
{
  "word": "run",
  "source": "en",
  "target": "ar",
  "translatedText": "اركض",
  "alternatives": ["تشغيل", "اركضوا", "اهرب"],
  "detectedLanguage": null
}
```

### Add a note

```bash
curl -X POST http://localhost:3000/api/anki/notes \
  -H 'Content-Type: application/json' \
  -d '{
    "word": "run",
    "translation": "اركض",
    "deck": "Default",
    "noteType": "Basic",
    "frontField": "Front",
    "backField": "Back",
    "tags": ["anki-autoadd"]
  }'
```

```json
{
  "noteId": "1794180607750",
  "cardIds": ["1794180607750"]
}
```

A duplicate note returns `409` with `{"error":"This card already exists in Anki.","details":{"duplicateNoteIds":["…"]}}`.
Other Anki validation errors return `400` with a readable message.

## Project structure

```text
anki-autoadd/
├── client/                       React + Vite front end
│   ├── src/
│   │   ├── api/                  fetch wrapper, split per concern
│   │   ├── components/           app shell, home, word, settings, icons
│   │   ├── hooks/                one stateful concern per hook
│   │   ├── settings/             defaults, storage, validation, tags
│   │   ├── storage/              recent-word history
│   │   ├── styles/               one stylesheet per concern
│   │   ├── theme/                light/dark resolution and persistence
│   │   ├── utils/                small pure helpers
│   │   ├── App.jsx               composition root
│   │   └── main.jsx              React root + router
│   ├── test/                     node:test files
│   ├── index.html
│   └── vite.config.js            Dev server on 3000, /api proxy to 3001
├── server/                       Express API
│   ├── config/                   dotenv, defaults, assembled config
│   ├── lib/                      errors, fetch, validation, escaping
│   ├── routes/                   one router per feature
│   ├── services/
│   │   ├── libretranslate/       language list + translation client
│   │   └── anki/                 Anki-Connect v1 JSON-RPC client
│   ├── test/                     node:test files
│   ├── app.js                    Express app factory
│   ├── errors.js                 central error handler
│   ├── static.js                 serve client/dist or a dev hint
│   └── index.js                  listen + startup log
├── docs/
│   ├── design/                   architecture and conventions
│   └── logo.svg
├── AGENTS.md                     instructions for contributors and agents
├── .env.example
└── package.json                  npm workspaces + dev/build/start/test scripts
```

See [`docs/design/overview.md`](docs/design/overview.md) for the full module map.

## Documentation

- [`AGENTS.md`](AGENTS.md) — contributor and agent instructions, including the mandatory
  small-files rule.
- [`docs/design/overview.md`](docs/design/overview.md) — architecture, request flows, API surface.
- [`docs/design/client.md`](docs/design/client.md) — React structure, hooks, settings, styles.
- [`docs/design/server.md`](docs/design/server.md) — Express routes, services, validation.
- [`docs/design/conventions.md`](docs/design/conventions.md) — file layout, naming, tests.
- [`docs/design/decisions.md`](docs/design/decisions.md) — recorded design decisions.

## How it works

- **Translation** — the server calls `POST /translate` on LibreTranslate with `format: "text"` and
  `alternatives`. Duplicate alternatives and the main translation are removed before returning up
  to three alternatives.
- **Anki notes** — the server calls `notes.validate` first, which gives friendly duplicate and
  field errors, then `notes.create` with `duplicates.allow: false`.
- **Field safety** — the word and translation are HTML-escaped before being written to Anki fields.
- **No CORS surprises** — all upstream calls happen server-side. Anki-Connect can keep its origin
  restrictions in place.
- **Settings** — source/target language, deck, note type, fields, and tags are stored under
  `anki-autoadd.settings.v1` in `localStorage`.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Red dot next to LibreTranslate | Is the instance running? Try `curl http://localhost:5000/languages`. |
| Red dot next to Anki | Is Anki open with Anki-Connect enabled? Try `curl -X POST http://localhost:8765 -d '{"action":"version","version":6}'`. |
| Decks or note types are empty | Anki must be running when the page loads. Click **Refresh** on the word page or reopen the app. |
| `LibreTranslate is not reachable` | Check `LIBRETRANSLATE_URL` in `.env` and restart the server. |
| `Anki-Connect: …` error | Check `ANKI_CONNECT_URL`, the Anki-Connect API key, and that the v1 API is available. |
| `This card already exists in Anki` | Anki found a note with the same field values. Choose another translation or edit the existing note. |
| No sound from the speaker button | The browser needs a text-to-speech voice for that language. Install a voice in your OS/browser, or try another language. |
| Note creation fails with a field error | In **Settings**, pick the correct note type and front/back fields; the app loads the available field names from Anki. |
| Settings did not apply | Settings are saved per browser. Use the same browser/profile, or click **Save settings** again. |

> [!TIP]
> If a deck name is not in the datalist, type it manually. The deck must already exist in Anki;
> the app does not create decks automatically.

## Development

```bash
npm run dev        # API on :3001 + Vite on :3000 with /api proxy
npm run dev:server # API only
npm run dev:client # Vite only
npm run build      # Build the React client into client/dist
npm start          # Serve client/dist + API on PORT (default 3000)
npm test           # Run server and client node:test suites
```

The project uses npm workspaces (`client` and `server`). Install dependencies once from the
repository root.

## Tests

```bash
npm test
```

Tests use Node's built-in `node:test` and cover the pure modules: HTML escaping, alternative
deduplication, required-string validation, environment defaults, settings validation, tag
parsing, URL decoding, field alignment, and option handling. Upstream integrations are verified
against live LibreTranslate and Anki-Connect instances.
