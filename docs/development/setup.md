# Development setup

## Requirements

- Node.js 20 or newer, npm.
- LibreTranslate and Anki with Anki-Connect for manual end-to-end checks. Unit tests do not need
  them.
- Chrome/Chromium if you want to load the unpacked extension.

## Install and run

```bash
npm install
cp .env.example .env
npm run dev
```

The web client is on <http://localhost:3000>; the Express API listens on `PORT` and is reached
through the Next.js rewrite at `/api` using `APP_SERVER_URL`.

## Scripts

Run these from the repository root.

| Script | What it does |
| --- | --- |
| `npm run dev` | Runs the API and web client together. |
| `npm run dev:server` | API only, port from `.env` (`5011` by default). |
| `npm run dev:client` | Web client only, port `3000`; needs the API for `/api` calls. |
| `npm run build` | Builds `shared`, `client`, and `extension`. |
| `npm start` | Runs the built client and the API together. |
| `npm run preview` | `build` followed by `start`. |
| `npm test` | Runs tests in `shared`, `server`, `client`, and `extension`. |

## Chrome extension

The extension is a standalone MV3 client that talks only to the Express app server. Its build
reads `APP_SERVER_URL` from the root `.env`; the web client is not required.

```bash
npm run build -w extension   # production build
npm run dev -w extension     # WXT dev mode
```

Load the unpacked extension in Chrome: open `chrome://extensions`, enable **Developer mode**,
click **Load unpacked**, and select `extension/.output/chrome-mv3`. Keep the app server running at
`APP_SERVER_URL`.

## Tests

Tests use Node's built-in `node:test` and `node:assert/strict`; there is no test framework and no
mocking of upstream HTTP.

- `shared/test/` covers pure shared helpers, settings, storage logic, and derivation.
- `server/test/` covers pure server helpers: escaping, validation, and config mapping.
- `client/test/` covers pure client-only helpers such as storage/theme behaviour.
- `extension/test/` covers pure extension helpers.

```bash
npm test
npm run test -w server
npm run test -w extension
node --test server/test/escapeHtml.test.js
```

Route/service behaviour against live upstreams is verified manually because upstreams are stateful.

## Before you open a pull request

1. Read [`../../AGENTS.md`](../../AGENTS.md), especially the small-files rule.
2. Run `npm test`.
3. Run `npm run build`.
4. Check that no source file crossed the size ceiling; split instead of growing a file.
5. Update the matching page in [`../design/`](../design/) if the structure changed, including
   [`../design/extension.md`](../design/extension.md) for extension behaviour/permissions.
6. Add an entry to `client/src/docs/sections.js` when you add a page under `docs/`.

## Conventions in one line

Plain ESM JavaScript, `.jsx` only where JSX appears, relative imports with extensions, no path
aliases, one responsibility per file, and Conventional Commit messages. Details are in
[`../design/conventions.md`](../design/conventions.md).