# Anki API reference

These endpoints proxy Anki-Connect's v1 JSON-RPC API. They need a running Anki with Anki-Connect
enabled; see [Configuration](configuration.md) for the URL and key.

## `GET /api/anki/decks`

Deck names and IDs, sorted by name.

```json
[{ "id": 1, "name": "Default", "kind": "normal" }]
```

## `GET /api/anki/note-types`

```json
[{ "id": 1234567890, "name": "Basic" }]
```

## `GET /api/anki/note-types/:name/fields`

Field names for one note type, in Anki's order. The name is URL-encoded.

```json
{ "name": "Basic", "fields": ["Front", "Back"] }
```

## `POST /api/anki/notes`

Creates one note. Every field is required; `frontField` and `backField` must differ. `tags` is
optional and defaults to an empty list.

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

Success returns `201` with the new IDs:

```json
{ "noteId": "1794180607750", "cardIds": ["1794180607750"] }
```

## What the server does

1. Rejects missing or blank fields and identical front/back fields (`400`).
2. Escapes the word and translation for HTML.
3. Calls `notes.validate` before creating anything.
4. Reports an existing note as `409` with `details.duplicateNoteIds`.
5. Creates with duplicates disallowed, then returns the result.

Decks and note types are never created here. A name that does not exist fails with Anki's message.
See the [error reference](api-errors.md) for every status the API can return.
