# Configuration

The server reads configuration from `.env` at the repository root. Browsers have no secrets: they
get first-run defaults from `GET /api/config`, store settings locally, and hold only
server-produced ciphertext for AI keys.

## Environment variables

Copy `.env.example` to `.env` and edit what you need.

| Variable | Default | Used for |
| --- | --- | --- |
| `PORT` | `5011` | Port the Express server listens on when started directly or through npm scripts. |
| `APP_SERVER_URL` | `http://localhost:5011` | App server URL baked into the web client and extension at build time; Next.js rewrites and extension `host_permissions` use it. |
| `LIBRETRANSLATE_URL` | `http://localhost:5000` | LibreTranslate base URL; the server appends `/languages` and `/translate`. |
| `LIBRETRANSLATE_API_KEY` | *(empty)* | Sent as `api_key` when your LibreTranslate instance requires one. |
| `ANKI_CONNECT_URL` | `http://localhost:8765` | Anki-Connect base URL; the server posts JSON-RPC to `/api/v1`. |
| `ANKI_CONNECT_API_KEY` | *(empty)* | Sent as a bearer token when Anki-Connect is configured with a key. |
| `DEFAULT_SOURCE_LANG` | `en` | Default source language recorded in settings. Lookups start at *Detect language*. |
| `DEFAULT_TARGET_LANG` | `ar` | Default target language when no recent target exists. |
| `DEFAULT_DECK` | `Default` | Default Anki deck. `.env.example` ships a sample deck name. |
| `DEFAULT_NOTE_TYPE` | `Basic` | Default Anki note type. |
| `DEFAULT_FRONT_FIELD` | `Front` | Field that receives the word. |
| `DEFAULT_BACK_FIELD` | `Back` | Field that receives the translation. |
| `DEFAULT_TAGS` | `anki-autoadd` | Comma-separated tags; blanks are dropped. |
| `AI_ENCRYPTION_SECRET` | *(empty)* | Encrypts user-entered AI keys server-side. If unset, AI endpoints return HTTP `503` with `setupError: true`. |

Trailing slashes are removed from the URLs. The `.env` file is read from the repository root even
when the server, web client, or extension is started from its workspace folder; a `server/.env` is
also accepted as a server-side fallback.

> [!NOTE]
> The client's language list is fixed to English and Arabic, plus *Detect language* for the source.
> The `DEFAULT_*_LANG` values are useful as starting targets, not as a way to add languages.

## Ports

| Process | Development | Production (`npm start`) |
| --- | --- | --- |
| Next.js client | `3000` (`next dev --port 3000`) | `3000` (`next start --port 3000`) |
| Express API | `5011` (`node --watch index.js`) | `5011` (`node index.js`) |

Next.js rewrites `/api/:path*` to `APP_SERVER_URL` in both modes, so the browser only ever calls
port `3000`. Keep `PORT` and the port in `APP_SERVER_URL` in sync in `.env`.

## First-run defaults versus saved settings

`.env` supplies the defaults the Settings dialog starts from. Once you press **Save**, the browser
copy wins and `.env` changes no longer affect that browser. **Reset** in Settings reloads the
current defaults.

## Browser storage

All of these keys are in `localStorage`, scoped to the origin you use (`localhost` and `127.0.0.1`
are different origins).

| Key | Contents |
| --- | --- |
| `anki-autoadd.settings.v1` | Providers, Anki target, tags, alternatives, speech values. |
| `anki-autoadd.theme.v1` | `light` or `dark`. |
| `anki-autoadd.recent.v1` | Up to eight recent lookups with their language pair. |
| `anki-autoadd.recentSource.v1` | The last source language you used. |
| `anki-autoadd.recentTarget.v1` | The last target language you used. |
| `anki-autoadd.pending.v1` | Notes waiting to be retried against Anki. |
| `anki-autoadd.saved.v1` | Notes saved for later. |

Clearing site data removes all of them. There is no server-side backup.

## AI endpoints

The app server exposes `POST /api/ai-key/encrypt`, `GET|POST /api/ai-models`, and
`GET|POST /api/ai-translate`. Plaintext `apiKey` fields are rejected with HTTP `400`; when
`AI_ENCRYPTION_SECRET` is unset, AI endpoints return HTTP `503` with `setupError: true`. See
[API reference](api.md) and [`design/server.md`](../design/server.md).

## Related

- [Getting started](../user-guide/getting-started.md) — install and run.
- [Troubleshooting](../operations/troubleshooting.md) — when a URL or key is wrong.
