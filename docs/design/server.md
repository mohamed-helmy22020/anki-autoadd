# Server design

Express 4, ESM, no build step. `server/index.js` starts the process; `server/app.js` builds the
app; everything else is a small module.

## Directory map

```text
server/
├── index.js              listen + startup log
├── app.js                app factory: JSON, /api, static, error handler
├── static.js             serve client/dist or a dev hint
├── errors.js             central Express error handler
├── config/
│   ├── env.js            dotenv paths
│   ├── defaults.js       pure env → defaults mapping
│   └── index.js          assembled config object
├── lib/
│   ├── HttpError.js      status-carrying error
│   ├── fetchJson.js      fetch + JSON + timeout + friendly 502s
│   ├── http.js           barrel for the two above
│   ├── asyncRoute.js     promise-aware route wrapper
│   ├── requireString.js  trimmed required-string validator
│   └── escapeHtml.js     note-field escaping
├── routes/
│   ├── index.js          mounts routers under /api
│   ├── config.js
│   ├── health.js
│   ├── languages.js
│   ├── translate.js
│   └── anki/
│       ├── index.js      mounts decks, note-types, notes
│       ├── decks.js
│       ├── noteTypes.js
│       └── notes.js
├── services/
│   ├── libretranslate/
│   │   ├── languages.js  cached language list
│   │   ├── translate.js  translate + alternative cleanup
│   │   ├── alternatives.js  pure dedupe/cap
│   │   └── index.js
│   └── anki/
│       ├── rpc.js        v1 JSON-RPC transport
│       ├── decks.js
│       ├── noteTypes.js
│       ├── notes.js      validate then create
│       └── index.js
└── test/                 node:test files
```

## Request lifecycle

1. `app.js` installs `express.json`, mounts `/api`, mounts the client, then `errorHandler`.
2. `routes/index.js` mounts one router per feature and a JSON 404 for unknown API paths.
3. Route modules validate input with `requireString` and delegate to a service.
4. `asyncRoute` forwards rejected promises to `errorHandler`.
5. `errorHandler` emits `{ error, details? }` with the error's status, or `500` for unknown
   errors, logging only server-side failures.

## Upstream clients

Both services use `fetchJson`, which applies an `AbortSignal.timeout`, parses JSON, and converts
network/parse failures into `502` `HttpError`s naming the service and URL.

### LibreTranslate

`languages.js` caches `/languages` for five minutes and supports `{ force, timeout }` for health
checks. `translate.js` posts `{ q, source, target, format: 'text', alternatives }`, adds
`api_key` when configured, rejects empty translations, and delegates dedupe/capping to the pure
`alternatives.js`.

### Anki-Connect

`rpc.js` posts JSON-RPC 2.0 to `/api/v1`, adds a bearer token when configured, and maps HTTP
`401`/`403` and JSON-RPC errors to `502`. `notes.js` builds the note, escapes the word and
translation with `escapeHtml`, calls `notes.validate`, maps duplicates to `409`, maps other
validation issues to `400`, then calls `notes.create` with `duplicates.allow: false`.

## Validation rules

- Missing/blank strings → `400` naming the field.
- Front and back fields must differ.
- Tags are trimmed, non-empty strings.
- `alternatives` is parsed and clamped to `0…5`, defaulting to `3`.
- Unknown `/api/*` routes → `404` JSON.

## Tests

`server/test/` covers pure modules only: `escapeHtml`, `requireString`, `uniqueAlternatives`, and
`buildDefaults`. Route/service integration is verified manually against live services, because
both upstreams are stateful.
