# Development setup

## Requirements

- Node.js 20 or newer, npm.
- LibreTranslate and Anki with Anki-Connect for manual end-to-end checks. Unit tests do not need
  them.

## Install and run

```bash
npm install
cp .env.example .env
npm run dev
```

The client is on <http://localhost:3000>; the API is on `3001` and is reached through the Next.js
rewrite at `/api`.

## Scripts

Run these from the repository root.

| Script | What it does |
| --- | --- |
| `npm run dev` | Next dev server plus the API with `node --watch`. |
| `npm run dev:server` | API only, port `3001`. |
| `npm run dev:client` | Client only, port `3000`; needs the API for `/api` calls. |
| `npm test` | Runs the server tests, then the client tests. |
| `npm run build` | Builds the Next.js client. |
| `npm start` | Runs the built client and the API together. |
| `npm run preview` | `build` followed by `start`. |

## Tests

Tests use Node's built-in `node:test` and `node:assert/strict`; there is no test framework and no
mocking of upstream HTTP.

- `server/test/` covers pure server helpers: escaping, required strings, alternative cleanup, and
  the `.env` default mapping.
- `client/test/` covers pure client helpers: field alignment, settings validation, URL decoding,
  tag parsing, theme resolution, and translation derivation.

```bash
npm test                       # everything
npm run test -w server          # one workspace
node --test server/test/escapeHtml.test.js
```

Route and service behaviour against live LibreTranslate or Anki-Connect is verified manually,
because both upstreams are stateful.

## Before you open a pull request

1. Read [`../../AGENTS.md`](../../AGENTS.md), especially the small-files rule.
2. Run `npm test`.
3. Run `npm run build`.
4. Check that no source file crossed the size ceiling; split instead of growing a file.
5. Update the matching page in [`../design/`](../design/) if the structure changed.
6. Add an entry to `client/src/docs/sections.js` when you add a page under `docs/`; the `/docs`
   route renders it from Markdown and needs no JSX copy.

## Conventions in one line

Plain ESM JavaScript, `.jsx` only where JSX appears, relative imports with extensions, no path
aliases, one responsibility per file, and Conventional Commit messages. Details are in
[`../design/conventions.md`](../design/conventions.md).
