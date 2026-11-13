# API errors

Every failure is JSON with an `error` message and, sometimes, a `details` object.

| Status | Cause |
| --- | --- |
| `400` | Missing or blank field, identical front/back fields, or an Anki validation issue. |
| `404` | Unknown `/api` route. |
| `409` | Duplicate note. `details.duplicateNoteIds` lists the existing notes. |
| `502` | An upstream service failed, timed out, rejected the API key, or returned bad data. |
| `500` | Unexpected server error; details are logged server-side only. |

A duplicate looks like:

```json
{
  "error": "This card already exists in Anki.",
  "details": { "duplicateNoteIds": ["1794180607750"] }
}
```

A missing field names the field:

```json
{ "error": "Missing required field: translation" }
```

## How the client reacts

The client wraps failures in `ApiError`, which keeps `status` and `details`:

| Status | UI behaviour |
| --- | --- |
| `409` | The card shows *Already in Anki* and is not retried. |
| `0` (server unreachable) or `502` | The note is queued for retry. |
| Other `4xx` | The card shows *Try again* with the message. |

Status `0` is produced by the client itself when `fetch` cannot reach the app server; the server
never returns it.

## Related

- [API reference](api.md) — translation and metadata endpoints.
- [Anki API reference](api-anki.md) — deck, note type, and note endpoints.
- [Troubleshooting](../operations/troubleshooting.md) — fixing upstream failures.
