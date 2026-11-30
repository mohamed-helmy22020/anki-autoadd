<p align="center">
  <img src="docs/logo.svg" alt="Anki Autoadd" width="96" height="96" />
</p>

<h1 align="center">Anki Autoadd</h1>

<p align="center">
  Look up a word with LibreTranslate, pick the translation you like, and send it to Anki.
</p>

<p align="center">
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white" alt="Node.js 20+" /></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/next.js-16-000000?logo=next.js&logoColor=white" alt="Next.js 16" /></a>
  <a href="https://libretranslate.com"><img src="https://img.shields.io/badge/LibreTranslate-self--hosted-1565c0" alt="LibreTranslate" /></a>
  <a href="https://git.sr.ht/~foosoft/anki-connect"><img src="https://img.shields.io/badge/Anki--Connect-v1-2e6da4" alt="Anki-Connect v1" /></a>
</p>

Anki Autoadd is a small self-hosted tool for language learners. Use the Next.js web app or the
standalone MV3 Chrome extension to look up a word or sentence, compare translations, and add the
one you like to Anki with one click. The extension works with only the Express app server running
at `APP_SERVER_URL`; the web client is not required.

Both clients talk only to the Express app server. The server proxies translation services and
Anki-Connect, keeps API keys server-side, and avoids browser CORS/origin restrictions with
Anki-Connect.

```mermaid
flowchart LR
  Browser["Web client<br/>localhost:3000"] -->|"/api/*"| Server["Express app server<br/>localhost:5011"]
  Ext["Chrome extension"] -->|"HTTP :5011"| Server
  Server -->|"POST /translate"| LT["LibreTranslate<br/>localhost:5000"]
  Server -->|"HTTPS"| GT["Google Translate"]
  Server -->|"npm package"| BT["Bing Translate"]
  Server -->|"JSON-RPC /api/v1"| AC["Anki-Connect<br/>localhost:8765"]
  AC --> Anki[("Anki")]
```

## Preview

**Home page** — start a lookup and see whether LibreTranslate and Anki-Connect are reachable.

![Home page with the lookup form, service health indicators, and feature overview](docs/screenshots/home.png)

**Translation results** — compare three providers, pick an alternative, or add your own wording.
Available in light and dark themes.

![Translation cards from LibreTranslate, Google Translate, and Bing Translate with alternatives in light theme](docs/screenshots/lookup.png)

![The same translation cards and alternatives in dark theme](docs/screenshots/lookup-dark.png)

**Settings** — choose providers, languages, Anki fields, speech voices, and history options.

![Settings dialog with translation, AI, Anki, speech, history, and storage sections](docs/screenshots/settings.png)

_Sample translations are shown for illustration._

## Features

- **URL-driven lookup** — `/sentence/:text` translates the word or sentence in the URL, so lookups
  can be bookmarked or opened from a browser search shortcut.
- **Chrome extension** — Standalone MV3 extension with popup, selection action via icon or
  context menu, and a floating panel. It talks only to the app server configured by
  `APP_SERVER_URL` at build time; the web client is not required.
- **Three translation providers** — LibreTranslate, Google Translate, and Bing Translate side by
  side; enable or disable each one in Settings.
- **Configurable alternatives** — LibreTranslate's `alternatives` option, from zero to five cards.
- **Built-in documentation** — `/docs` renders the user guide, reference, and development pages in
  this repository.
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
- Chrome/Chromium to load the unpacked extension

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

Open <http://localhost:3000> and type a word. In development, Next.js serves the client on port
`3000` and proxies `/api` to the Express server at `APP_SERVER_URL`.

Make sure the services are running before you start:

```bash
# LibreTranslate (example with Docker)
docker run -d --name libretranslate -p 5000:5000 libretranslate/libretranslate

# Anki-Connect is an Anki add-on: keep Anki open and the add-on enabled.
```

The header shows a green dot next to each service once it is reachable.

### Use the browser extension

The extension needs only the app server URL configured by `APP_SERVER_URL` in `.env`; the web
client is not required.

```bash
npm run build -w extension
```

Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select
`extension/.output/chrome-mv3`.

## Production build

```bash
npm run build
npm start
```

`npm start` runs the Next.js client on port `3000` and the Express API at `APP_SERVER_URL`. Open
<http://localhost:3000/sentence/hello>.

## Usage

1. Open the home page and type a word, or navigate directly to
   `http://localhost:3000/sentence/<word>`.
2. Compare the translations from the enabled providers and LibreTranslate's alternatives.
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
| `AI_ENCRYPTION_SECRET` | *(empty)* | Encrypts user-entered AI keys; if unset, AI endpoints are disabled |

The language selects are fixed to English and Arabic, with *Detect language* as a source option.
Decks and note types are populated from Anki-Connect; you can still type a custom name into either
field. Source and target can also be set per lookup with the `source` and `target` URL parameters.

## API

The client uses these endpoints. They are also useful from scripts.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/config` | Default settings from `.env` |
| `GET` | `/api/health` | Reachability of LibreTranslate and Anki-Connect |
| `GET` | `/api/languages` | LibreTranslate language list |
| `GET` | `/api/translate?q=&source=&target=&alternatives=` | Main translation plus alternatives |
| `GET` | `/api/google-translate?q=&source=&target=` | Google translation |
| `GET` | `/api/bing-translate?q=&source=&target=` | Bing translation |
| `POST` | `/api/ai-key/encrypt` | Encrypt a user-entered AI key |
| `GET\|POST` | `/api/ai-models` | List AI models for the configured provider |
| `GET\|POST` | `/api/ai-translate` | AI translation |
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
├── shared/                       Plain ESM source of truth (web + extension)
│   └── src/
│       ├── api/                  request helpers and endpoint methods
│       ├── components/           shared presentational UI
│       ├── hooks/                shared hooks
│       ├── settings/             defaults, validation, language/preset helpers
│       ├── storage/              storage interface and adapters
│       ├── styles/               shared design-system CSS
│       └── ...                   queue, theme, utils
├── client/                       Next.js 16 web client
│   └── src/
│       ├── app/                  routes and layouts
│       ├── components/           app shell, home, word, settings, docs, dialogs
│       ├── context/              cross-page client context
│       ├── docs/                 documentation manifest and Markdown loader
│       ├── hooks/                one stateful concern per hook
│       ├── lib/                  server-only cached data helpers
│       ├── settings/             client-only sync localStorage settings adapter
│       ├── storage/              recent, pending, and saved lists
│       └── theme/                light/dark resolution and persistence
├── server/                       Express API
│   ├── config/                   dotenv, defaults, assembled config
│   ├── lib/                      errors, fetch, validation, escaping, cache
│   ├── routes/                   one router per feature
│   ├── services/                 LibreTranslate, Google, Bing, AI, Anki clients
│   ├── test/                     node:test files
│   ├── app.js                    Express app factory
│   ├── errors.js                 central error handler
│   └── index.js                  listen + startup log
├── extension/                    WXT + React MV3 Chrome extension
│   ├── entrypoints/              background, content, popup, options
│   ├── components/               extension UI
│   ├── lib/                      extension helpers
│   ├── styles/                   extension stylesheet entry and panel CSS
│   ├── test/                     node:test files
│   └── wxt.config.js             manifest/permissions
├── docs/                         documentation, rendered in the app at /docs
│   └── screenshots/              preview images used in this README
├── AGENTS.md
├── .env.example
└── package.json                  npm workspaces + dev/build/start/test scripts
```

See [`docs/design/overview.md`](docs/design/overview.md) for the full module map.

## Documentation

- [`docs/README.md`](docs/README.md) — the documentation hub: user guide, configuration, API
  reference, troubleshooting, and development setup. The same pages render in the app at
  <http://localhost:3000/docs>.
- [`AGENTS.md`](AGENTS.md) — contributor and agent instructions, including the mandatory
  small-files rule.
- [`docs/design/overview.md`](docs/design/overview.md) — architecture, request flows, API surface.
- [`docs/design/client.md`](docs/design/client.md) — Next.js structure, hooks, settings, styles.
- [`docs/design/server.md`](docs/design/server.md) — Express routes, services, validation.
- [`docs/design/conventions.md`](docs/design/conventions.md) — file layout, naming, tests.
- [`docs/design/decisions.md`](docs/design/decisions.md) — recorded design decisions.
- [`docs/design/extension.md`](docs/design/extension.md) — extension structure, message flow, and permissions.
