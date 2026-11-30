# AGENTS.md

Instructions for anyone (human or AI) changing this repository.

## Mandatory: keep files small

**Every file must be as small as possible.** This is the primary architectural rule of the
project, not a style preference.

- One module = one responsibility. If a file starts doing two things, split it.
- Prefer many small files over a few medium ones. A 30-line file with a clear name is better
  than a 90-line file with three exports.
- Target **under ~80 lines** per source file. Treat **150 lines** as a hard ceiling; if you need
  to exceed it, split first and explain why in the pull request.
- Split by axis, not arbitrarily: route vs. service, pure logic vs. I/O, component vs. hook vs.
  formatter, one CSS concern per stylesheet.
- A new helper, constant, icon, or validator gets its own file and is re-exported from a local
  `index.js` barrel.
- When editing an existing file, look for something to extract. Do not let a change grow a file
  past the ceiling.
- Tests follow the same rule: one behaviour group per file.

If a change adds more than roughly 60 lines to an existing file, stop and split instead.

## Read the design docs before changing structure

The docs below describe the intended shape. Reach for the one that matches the branch you are
on, then keep it true:

- **Changing the React app, hooks, components, settings, or CSS** → read
  [`docs/design/client.md`](docs/design/client.md).
- **Changing routes, upstream services, validation, or error handling** → read
  [`docs/design/server.md`](docs/design/server.md).
- **Adding files, naming things, writing tests, or deciding where code belongs** → read
  [`docs/design/conventions.md`](docs/design/conventions.md).
- **Wondering why something is built this way, or about to reverse a decision** → read
  [`docs/design/decisions.md`](docs/design/decisions.md).
- **Needing the big picture, request flow, or environment variables** → read
  [`docs/design/overview.md`](docs/design/overview.md).

If a structural change makes a doc wrong, update the doc in the same commit.

## Project facts

- npm workspaces: `shared` (plain JS ESM), `client` (Next.js 16), `server` (Express 4, ESM), and `extension` (WXT + React MV3).
- Production: `npm run build` then `npm start`; Next.js serves the client on `:3000` and Express serves `/api` at `APP_SERVER_URL` (port `5011` by default).
- Development: `npm run dev` runs Next.js on `3000` and the API at `APP_SERVER_URL`; Next.js rewrites `/api`.
- Tests: `npm test` (Node's built-in `node:test`, no test framework).
- Upstreams: LibreTranslate and Anki-Connect v1 JSON-RPC at `/api/v1`.
- Upstream API keys and direct upstream calls stay server-side; the server proxies them. A user-entered AI key may be pasted in a browser, but browsers hold only server-produced ciphertext and never an encryption key.

## Before you finish

1. Run `npm test` (root test now includes the `shared` workspace).
2. Run `npm run build` (root build now includes the `shared` workspace).
3. Check that no source file crossed the size ceiling.
4. Update the matching design doc and this file if the structure changed.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `mohamed-helmy22020/anki-autoadd`, driven with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage roles mapped 1:1 to label names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` plus `docs/adr/`. See `docs/agents/domain.md`.
