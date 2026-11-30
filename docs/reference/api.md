# API reference

The Express server exposes JSON endpoints under `/api`. In development and production the Next.js
client proxies `/api` to `APP_SERVER_URL`, so `http://localhost:3000/api/...` works from your
machine.

All responses are JSON. Errors use `{ "error": "message" }` with an optional `details` object.

## Translation

### `GET /api/translate`

LibreTranslate main translation plus alternatives.

| Query | Required | Notes |
| --- | --- | --- |
| `q` | yes | Word or sentence. |
| `source` | yes | Language code, or `auto`. |
| `target` | yes | Language code. |
| `alternatives` | no | `0`–`5`; anything else falls back to `3`. |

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

Alternatives exclude the main translation and duplicates, and are capped at the requested count.

### `GET /api/google-translate`

Requires `q`, `source`, and `target`. Returns `{ word, source, target, translatedText }`.

```bash
curl 'http://localhost:3000/api/google-translate?q=run&source=en&target=ar'
```

### `GET /api/bing-translate`

Same parameters as Google, and also returns `detectedLanguage` when Bing reports one.

## Metadata

### `GET /api/config`

First-run defaults derived from `.env`.

```json
{
  "defaults": {
    "sourceLang": "en",
    "targetLang": "ar",
    "deck": "Default",
    "noteType": "Basic",
    "frontField": "Front",
    "backField": "Back",
    "tags": "anki-autoadd"
  }
}
```

`tags` is a comma-separated string here, even though the internal config stores an array.

### `GET /api/health`

Reachability of both required services. Each check has a two-second timeout and the whole result is
cached for ten seconds.

```json
{
  "libretranslate": { "ok": true, "error": null },
  "anki": { "ok": false, "error": "fetch failed" }
}
```

### `GET /api/languages`

The raw language list from LibreTranslate, normally `[{ "code": "en", "name": "English" }, ...]`.
The client does not call it; its language selects are fixed.

## AI translation

These endpoints are served by the Express app server. Provider calls are made server-side; browsers
send only ciphertext keys.

### `POST /api/ai-key/encrypt`

Accepts `{ "apiKey": "<plaintext>" }` and returns `{ "encryptedKey": "enc:v1:..." }`. Plaintext
`apiKey` fields are rejected elsewhere with HTTP `400`; browsers store only the ciphertext.

### `GET|POST /api/ai-models`

Returns available AI models for the configured provider. Accepts provider/settings in the query
(GET) or body (POST), including `aiApiKey` as ciphertext.

### `GET|POST /api/ai-translate`

Translates text with the configured AI provider. Accepts translation input and provider settings,
including `aiApiKey` as ciphertext.

If `AI_ENCRYPTION_SECRET` is unset, AI endpoints return HTTP `503` with `setupError: true`.

## Anki

Deck, note type, field, and note endpoints are documented in the
[Anki API reference](api-anki.md).

## Errors

Status codes, response bodies, and how the client reacts are documented in the
[error reference](api-errors.md).
