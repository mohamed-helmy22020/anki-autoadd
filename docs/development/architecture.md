# Architecture

Anki Autoadd is two npm workspaces in one repository: a Next.js client and an Express API. The
browser talks only to the API, which owns every upstream call.

```mermaid
flowchart LR
  Browser["Next.js client<br/>:3000"] -->|"/api/*"| Server["Express API<br/>:3001"]
  Server -->|"POST /translate"| LT["LibreTranslate<br/>:5000"]
  Server -->|"HTTPS"| Google["Google Translate"]
  Server -->|"npm package"| Bing["Bing Translate"]
  Server -->|"JSON-RPC /api/v1"| AC["Anki-Connect<br/>:8765"]
  AC --> Anki[("Anki")]
```

Keeping the calls server-side hides optional API keys, avoids browser CORS problems with
Anki-Connect, and gives one place to normalize errors and escape note fields.

## Request flow

1. A page reads the text and language pair from the URL.
2. `useTranslation` calls one endpoint per enabled provider in parallel.
3. Each response becomes a card; failures stay inside their own card.
4. An add posts to `/api/anki/notes`; the server validates, rejects duplicates, escapes the
   fields, and creates the note.
5. Network or upstream failures queue the note locally instead of failing outright.

## Where things live

```text
client/src/
├── app/          routes: home, /sentence/[sentence], /docs
├── components/   app shell, home, sentence, word, settings, docs, dialogs, icons
├── hooks/        stateful logic, one concern per hook
├── api/          the only fetch callers
├── docs/         documentation manifest, Markdown loader, link mapping
├── settings/     defaults, validation, tags, language list, storage
├── storage/      recent, pending, and saved lists
├── styles/       one stylesheet per concern, imported by styles/index.css
├── theme/        theme resolution and persistence
└── utils/        small pure helpers

server/
├── config/       dotenv, env defaults, assembled config
├── lib/          errors, fetch with timeout, validation, escaping, cache
├── routes/       one router per feature, mounted under /api
├── services/     LibreTranslate, Google, Bing, and Anki-Connect clients
├── app.js        Express app factory
└── index.js      listen and startup log
```

## Boundaries

- **Pages are thin.** Files in `app/` resolve params and compose components.
- **State lives in hooks and context.** `AppShell` owns settings, health, theme, toasts, and the
  pending and saved queues; pages receive props.
- **The server is stateless.** Settings and queues are browser-side; only caches are kept in
  memory and they are safe to lose.
- **Errors are structured.** `HttpError` carries a status; the client's `ApiError` carries the
  status and details, which is how `409` becomes *Already in Anki*.
- **Documentation is single-sourced.** `docs/**/*.md` is the only copy; `/docs` renders it at build
  time, and relative `.md` links become `/docs/<slug>` routes.

## Read more

- [`../design/overview.md`](../design/overview.md) — full request flows and configuration.
- [`../design/client.md`](../design/client.md) — composition, hooks, styling.
- [`../design/server.md`](../design/server.md) — routes, services, validation.
- [`../design/decisions.md`](../design/decisions.md) — why these boundaries exist.
- [`../reference/api.md`](../reference/api.md) — the HTTP surface, with
  [`api-anki.md`](../reference/api-anki.md) and [`api-errors.md`](../reference/api-errors.md).
