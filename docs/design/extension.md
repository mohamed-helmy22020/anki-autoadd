# Extension design

WXT + React Manifest V3 extension in the `extension` workspace. It is a second client that
talks only to the app server.

## Directory map

```text
extension/
├── wxt.config.js         manifest and module configuration
├── entrypoints/
│   ├── background.js     sole network caller, context menu and message router
│   ├── content.jsx       selection action and floating panel on ordinary pages
│   ├── popup/            popup HTML, React root, hooks and application
│   └── options/          settings tab HTML, React root and application
├── components/           presentational React components with an index barrel
└── lib/                  app-server client, provider runners, persistence and barrels
```

## Message flow

The popup and content script never call `fetch`. They send `lookup`, `health` and `config`
messages to the background service worker with `chrome.runtime.sendMessage`; the worker
performs every network request against `http://localhost:3001` and returns serializable
results. AI uses `encrypt-ai-key` and `ai-models`. Settings use `open-options`, `anki-decks`, `anki-note-types` and `anki-fields`.
Add-to-Anki uses `add-note`; pending and saved queues persist through shared transition logic
with the chrome adapter. Shared storage helpers are called with a `chrome.storage.local` adapter created in
the extension. The floating panel reuses the same lookup view as the popup.

## Selection action and panel

The content script runs on `<all_urls>` but exits on non-http(s) pages. It shows a small
icon for non-empty, non-editable selections, anchored to the selection. Clicking the icon or
using the context-menu action opens a shadow-root floating panel anchored near the
selection. Multi-word selections render clickable word chips. The panel dismisses on
outside click or Escape.

## Permissions

- `storage`: persist settings, recent words and cached translations.
- `contextMenus`: add the Anki Autoadd selection action.
- `host_permissions`: `http://localhost:3001/*` and `http://127.0.0.1:3001/*` only, for the
  app server. `<all_urls>` is used only for the content script that provides the selection
  action on any ordinary web page. No permission is granted for translation services,
  Anki-Connect or AI providers; those are reached through the app server.
