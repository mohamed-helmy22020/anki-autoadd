# Server design

Express 4, ESM, no build step. `server/index.js` starts the process; `server/app.js` builds the
app; everything else is a small module. Next.js serves the client; this server serves only `/api`.

## Directory map

```text
server/
├── index.js              listen + startup log
├── app.js                app factory: JSON body parsing, /api, error handler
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
│   ├── escapeHtml.js     note-field escaping
│   └── cache.js          promise cache with a TTL
├── routes/
│   ├── index.js          mounts routers under /api, then a JSON 404
│   ├── config.js
│   ├── health.js
│   ├── languages.js
│   ├── translate.js
│   ├── googleTranslate.js
│   ├── bingTranslate.js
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
│   ├── googletranslate/
│   │   ├── parse.js      pure response parsing
│   │   ├── translate.js  HTTP client
│   │   └── index.js
│   ├── bingtranslate/
│   │   ├── translate.js  `bing-translate-api` wrapper
│   │   └── index.js
│   └── anki/
│       ├── rpc.js        v1 JSON-RPC transport
│       ├── decks.js
│       ├── noteTypes.js
│       ├── notes.js      validate then create
│       └── index.js
└── test/                 node:test files
```

## Shared workspace

The `shared` workspace holds pure logic used by both clients. The server does not import it
today; AI translation and model discovery move into this server (see ADR 0003) and reuse its
settings and language mapping where applicable.

## Request lifecycle

1. `app.js` installs `express.json` (100 kB limit), mounts `/api`, then `errorHandler`.
2. `routes/index.js` mounts one router per feature and a JSON 404 for unknown API paths.
3. Route modules validate input with `requireString` and delegate to a service.
4. `asyncRoute` forwards rejected promises to `errorHandler`.
5. `errorHandler` emits `{ error, details? }` with the error's status, or `500` for unknown
   errors, logging only server-side failures.

The client is not served here. Next.js owns port `3000` and rewrites `/api` to this server at
`APP_SERVER_URL`.

## Upstream clients

Translation clients share `fetchJson`, which applies an `AbortSignal.timeout`, parses JSON, and
converts network/parse failures into `502` `HttpError`s naming the service and URL. Google, Bing,
and LibreTranslate translations are cached for seven days by `createCache`; the key includes the
text and language pair.

### LibreTranslate

`languages.js` caches `/languages` for seven days and supports `{ force, timeout }` for health
checks. `translate.js` posts `{ q, source, target, format: 'text', alternatives }`, adds `api_key`
when configured, rejects empty translations, and delegates dedupe/capping to the pure
`alternatives.js`.

### Google Translate

`translate.js` calls the public `translate.googleapis.com/translate_a/single` endpoint and hands the
raw body to the pure `parse.js`, which joins the translated segments. HTTP `5xx` maps to `502` and
other failures to `400`.

### Bing Translate

`translate.js` wraps the `bing-translate-api` package, passes `null` for the source when it is
`auto`, and reports the detected language when the package returns one.

### Anki-Connect

`rpc.js` posts JSON-RPC 2.0 to `/api/v1`, adds a bearer token when configured, and maps HTTP
`401`/`403` and JSON-RPC errors to `502`. `notes.js` builds the note, escapes the word and
translation with `escapeHtml`, calls `notes.validate`, maps duplicates to `409`, maps other
validation issues to `400`, then calls `notes.create` with `duplicates.allow: false`.

Health checks call LibreTranslate with `force: true` and Anki's `decks.list`, both with a two-second
timeout, and cache the combined result for ten seconds.

## Validation rules

- Missing/blank strings → `400` naming the field.
- Front and back fields must differ.
- Tags are trimmed, non-empty strings.
- `alternatives` is parsed and clamped to `0…5`, defaulting to `3`.
- `/api/anki/note-types/:name/fields` returns `{ name, fields }`, where `fields` is an array of
  field-name strings.
- Creating a note returns `201` with `{ noteId, cardIds }`.
- Unknown `/api/*` routes → `404` JSON.

## AI translation

`POST /api/ai-translate` and `POST /api/ai-models` proxy AI provider calls. `POST /api/ai-key/encrypt`
encrypts a user-entered AI key with `AI_ENCRYPTION_SECRET` and returns ciphertext. Missing
secret → HTTP `503` with `setupError: true`; a plaintext `apiKey` field → HTTP `400`. Browsers
store only ciphertext and the server decrypts in memory per request.

## Tests

`server/test/` covers pure modules only: `escapeHtml`, `requireString`, `uniqueAlternatives`,
`parseGoogleTranslation`, and `buildDefaults`. Route/service integration is verified manually
against live services, because both required upstreams are stateful.
