# Decisions

Short records of choices that shape the code. Add a new entry instead of silently reversing one.

## Server-side proxy

**Decision:** the browser talks only to the Express server; the server calls LibreTranslate and
Anki-Connect.

**Why:** API keys stay private, browser CORS is irrelevant, and Anki-Connect origin restrictions
can remain enabled. It also gives one place to normalize errors and escape note fields.

## Anki-Connect v1 JSON-RPC

**Decision:** use `POST /api/v1` with JSON-RPC 2.0 methods (`decks.list`, `noteTypes.get`,
`notes.validate`, `notes.create`).

**Why:** it is the supported API for new integrations, has typed records and structured errors,
and requires Anki 26.08+. The legacy action API at `/` is intentionally unused.

## Validate before create

**Decision:** call `notes.validate` first, then `notes.create` with `duplicates.allow: false`.

**Why:** validation distinguishes duplicates from field/deck problems, letting the UI show
*Already in Anki* (HTTP `409`) instead of a generic failure. `allow: false` is a second guard
against races.

## No automatic deck creation

**Decision:** a missing deck is an error; the app never creates decks.

**Why:** silently creating decks would scatter notes across unintended collections. The settings
dialog lists existing decks and still allows typing a name.

## Settings in localStorage

**Decision:** language, deck, note type, fields, and tags live under
`anki-autoadd.settings.v1`; `.env` only supplies first-run defaults via `/api/config`.

**Why:** settings are per-browser and need no server database. The server stays stateless and
restart-safe.

## Plain JavaScript, no TypeScript

**Decision:** the client and server are plain ESM JavaScript.

**Why:** the app is small, and the original build was JS. Type safety comes from small pure
modules and tests rather than a compiler step. Revisit only with a full migration, not piecemeal.

## Small-file architecture

**Decision:** aggressively split modules, components, hooks, routes, services, and stylesheets.

**Why:** small files are easier for humans and agents to navigate, review, and replace. The cost
is more files and barrels, which is acceptable at this size. The rule is enforced in `AGENTS.md`
and `conventions.md`.

## Theme

**Decision:** light and dark themes are CSS-token swaps driven by `data-theme` on `<html>`.

**Why:** every colour already flowed through custom properties, so a dark theme only needs token
overrides. The header toggle starts from `prefers-color-scheme`, then persists an explicit choice
under `anki-autoadd.theme.v1`. A tiny inline script in `index.html` applies the theme before React
loads to avoid a flash.

## Server serves the production build

**Decision:** in production Express serves `client/dist` and falls back to `index.html`; in
development Vite serves the client and proxies `/api`.

**Why:** one process and one port in production, hot reload in development, and no CORS setup.
