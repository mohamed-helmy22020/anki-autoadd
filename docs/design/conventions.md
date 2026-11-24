# Conventions

## The file-size rule

**Every file must be as small as possible.** One responsibility per file; prefer many small
files. Target under ~80 lines, hard ceiling 150. Split before growing. See `AGENTS.md`.

## Where code goes

| Kind of code | Location |
| --- | --- |
| HTTP route + request validation | `server/routes/**` |
| Upstream protocol / business logic | `server/services/**` |
| Cross-cutting helpers | `server/lib/**` |
| Environment/config | `server/config/**` |
| React page composition | `client/src/components/<area>/` |
| Stateful React logic | `client/src/hooks/` |
| Client-only adapters and client helpers | `client/src/settings/`, `client/src/storage/`, `client/src/theme/`, `client/src/lib/` |
| Documentation manifest and Markdown plumbing | `client/src/docs/` |
| Shared design-system styles | `shared/src/styles/<concern>.css` |
| Extension styles | `extension/styles/` |
| Pure shared logic (settings, languages, derivation, queues, theme, storage interface) | `shared/src/**` |
| Shared API/helpers/components/hooks used by web and extension | `shared/src/api/**`, `shared/src/components/**`, `shared/src/hooks/**` |
| Extension entrypoints, components and helpers | `extension/entrypoints/**`, `extension/components/**`, `extension/lib/**` |
| User and design documentation | `docs/**/*.md` |

A file may re-export siblings from a local `index.js`; that barrel should contain exports only.

## Documentation

Documentation is written once, in Markdown under `docs/`. To add a page:

1. Create the Markdown file in the section folder (`user-guide/`, `reference/`, `operations/`,
   `development/`, or `design/`).
2. Add an entry with `slug`, `file`, `title`, and `description` to
   `client/src/docs/sections.js`.
3. Link to it from related pages with a relative `.md` path; the app rewrites those links to
   `/docs/<slug>` automatically.

Do not copy page content into JSX. Keep each page focused on one subject and under the size ceiling.

## Naming

- Files: `camelCase.js` for modules, `PascalCase.jsx` for components.
- Components export named functions (`export function Header`). Only App Router files
  (`page.jsx`, `layout.jsx`, `not-found.jsx`) use default exports, as Next.js requires.
- Hooks start with `use`; one hook per file.
- Server route files are plural (`decks.js`, `notes.js`); service files match the operation
  (`listDecks`, `translate`).
- Booleans read as predicates (`isPrimary`, `hasClientBuild`).

## Shared workspace

The `shared` workspace is plain ESM JavaScript imported by both apps. It follows the
same small-file and barrel rules; its tests live in `shared/test/` and run with `npm test`.

## Imports

- Always include the `.js` / `.jsx` extension in client ESM imports.
- Import from the narrowest file; use a barrel only at a folder boundary.
- No path aliases. Relative paths only.

## Errors

- Server: throw `HttpError(status, message, details?)`; let `asyncRoute` and `errorHandler` do
  the rest. Never leak stack traces to clients.
- Client: `ApiError` from `api/request.js` carries `status` and `details`; map `409` to the
  duplicate state rather than a generic error.

## Testing

- Use Node's built-in `node:test` and `node:assert/strict`; no framework.
- Test pure functions and edge cases. Do not mock upstream HTTP; verify those flows manually.
- One behaviour group per file, named `<module>.test.js`.
- Run `npm test` from the repository root.

## CSS

- One concern per stylesheet; add it to `shared/src/styles/index.css` in cascade order.
- Prefer existing tokens and class names over new one-off styles.
- Keep responsive overrides in the `responsive-<area>.css` file for that area (home, header, word,
  manual, settings-form, modal, docs). `motion.css` holds the reduced-motion rule and is imported
  last.
- Extension imports shared styles via `extension/styles/index.css`; shadow-root UI injects inline CSS.

## Commits

Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `test:`). A refactor commit should
not change behaviour; say so in the body.
