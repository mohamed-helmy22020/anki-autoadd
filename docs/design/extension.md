# Extension design

WXT + React Manifest V3 extension in the `extension` workspace. It is a second client that
talks only to the app server.

## Directory map

```text
extension/
├── wxt.config.js         manifest and module configuration
├── entrypoints/
│   ├── background.js     sole network caller and message router
│   └── popup/            popup HTML, React root, hooks and application
├── components/           presentational React components with an index barrel
└── lib/                  app-server client, provider runners, persistence and barrels
```

## Message flow

The popup never calls `fetch`. It sends `lookup`, `health` and `config` messages to the
background service worker with `chrome.runtime.sendMessage`; the worker performs every
network request against `http://localhost:3001` and returns serializable results. Shared
storage helpers are called with a `chrome.storage.local` adapter created in the extension.
Custom translations are loaded and saved through the shared extras helpers after each
successful lookup.

## Permissions

- `storage`: persist settings, recent words and cached translations.
- `host_permissions`: `http://localhost:3001/*` and `http://127.0.0.1:3001/*` only, for the
  app server. No permission is granted for translation services, Anki-Connect or AI
  providers; those are reached through the app server.
