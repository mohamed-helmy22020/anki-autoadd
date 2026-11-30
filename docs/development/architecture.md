# Architecture

Anki Autoadd is four npm workspaces in one repository: `shared` (plain ESM source of truth),
`server` (Express API), `client` (Next.js web app), and `extension` (WXT + React MV3). The web
client and extension talk only to the app server, which owns every upstream call.

```mermaid
flowchart LR
  Browser["Web client<br/>:3000"] -->|"/api/* rewrite"| Server["Express app server<br/>:5011"]
  Ext["Extension<br/>popup/content/options"] -->|"runtime message"| BG["Background worker"]
  BG -->|"HTTP APP_SERVER_URL"| Server
  Shared["shared workspace"] -.-> Browser
  Shared -.-> Ext
  Server -->|"POST /translate"| LT["LibreTranslate"]
  Server -->|"HTTPS"| Google["Google Translate"]
  Server -->|"npm package"| Bing["Bing Translate"]
  Server -->|"JSON-RPC /api/v1"| AC["Anki-Connect"]
  AC --> Anki[("Anki")]
```

## Request flow

1. The web client reads URL/state and calls `/api/*`; Next.js rewrites those calls to
   `APP_SERVER_URL`.
2. The extension UI sends runtime messages to the background service worker, the sole extension
   network caller, which calls the Express app server at the build-time `APP_SERVER_URL`.
3. `useTranslation`/shared request logic calls one endpoint per enabled provider in parallel.
4. Each response becomes a card; failures stay inside their own card.
5. An add posts to `/api/anki/notes`; the server validates, rejects duplicates, escapes fields,
   and creates the note. Network/upstream failures can be queued locally.

## Where things live

```text
shared/src/     api, settings, storage logic, helpers, components, hooks, styles
client/src/
├── app/        routes: home, /sentence/[sentence], /docs
├── components/ app shell, home, sentence, word, settings, docs, dialogs
├── hooks/      stateful logic, one concern per hook
├── context/    cross-page client context
├── docs/       documentation manifest and Markdown loader
├── lib/        server-only cached data helpers
├── settings/   client-only sync localStorage settings adapter
├── storage/    recent, pending, and saved lists
└── theme/      theme resolution and persistence
server/         config, lib, routes, services, app.js, index.js
extension/      entrypoints, components, lib, styles, test, wxt.config.js
```

## Boundaries

- **Pages are thin.** Files in `app/` resolve params and compose components.
- **State lives in hooks and context.** `AppShell` owns settings, health, theme, toasts, and
  queues; pages receive props.
- **Shared is the source of truth.** Pure API/settings/storage logic, helpers, components, and
  hooks live in `shared`; clients keep only intentional adapters/stateful UI.
- **The server is stateless.** Settings and queues are browser-side; only caches are in memory.
- **Extension network boundary.** The background worker is the sole extension network caller.
  Declared permissions and their justifications are in [`../design/extension.md`](../design/extension.md)
  and [`../adr/0002-extension-permissions-and-framework.md`](../adr/0002-extension-permissions-and-framework.md).
- **Errors are structured.** `HttpError` carries a status; client `ApiError` carries status and
  details, which is how `409` becomes *Already in Anki*.

## Read more

- [`../design/overview.md`](../design/overview.md) — request flows and configuration.
- [`../design/client.md`](../design/client.md) — React structure and state flow.
- [`../design/server.md`](../design/server.md) — Express routes, services, validation.
- [`../design/extension.md`](../design/extension.md) — extension structure and permissions.
- [`../reference/api.md`](../reference/api.md) — HTTP surface.