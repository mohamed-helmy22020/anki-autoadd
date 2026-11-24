# ADR 0003: Move AI translate and model discovery into the app server

## Status

Accepted

## Context

AI translation and model discovery currently live in Next.js route handlers on
the web origin. A standalone extension cannot depend on the web origin being
open, so both apps need the same endpoints on the app server.

## Decision

Move the AI translation proxy and AI model discovery from the web origin into the
Express app server, exposing them under the existing `/api/ai-translate` and
`/api/ai-models` paths. Delete the Next.js handlers; the web client keeps
calling the same URLs unchanged because its `/api` rewrite forwards them to the
app server. The extension calls the same paths with an absolute app server URL.

## Consequences

- Both apps share one AI implementation and one error contract.
- The web origin loses its AI route handlers but keeps its rewrite.
- Provider adapters, prompt construction and caching relocate to the server.
- The app server becomes the only place that performs AI provider calls.
