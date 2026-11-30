# Extension design

WXT + React Manifest V3 extension in the `extension` workspace. It is a second client that
talks only to the app server.

## Directory map

```text
extension/
├── wxt.config.js         manifest and module configuration
├── public/               icons generated from docs/logo.svg
├── entrypoints/
│   ├── background.js     sole network caller, context menu and message router
│   ├── content.jsx       selection action, sentence link interception and panel, including
│   │                     local file pages
│   ├── popup/            popup HTML, React root, sentence-link toggle, hooks and application
│   └── options/          settings tab HTML, React root and application
├── components/           barrel re-exporting extension views
├── views/                popup/panel view composed from shared client components
├── lib/                  app-server client, provider runners, sentence link
│                         interception, barrels
└── styles/               extension CSS entry and panel styles
```

## Message flow

The popup and content script never call `fetch`. They send `lookup`, `health` and `config`
messages to the background service worker with `chrome.runtime.sendMessage`; the worker
performs every network request against the app server URL from the root `.env`
(`APP_SERVER_URL`), baked into the build, and returns serializable results. AI uses `encrypt-ai-key` and `ai-models`. Settings use `open-options`, `anki-decks`, `anki-note-types` and `anki-fields`.
Add-to-Anki uses `add-note`; pending and saved queues persist through shared transition logic
with the chrome adapter. Shared storage helpers are called with a `chrome.storage.local` adapter created in
the extension. The popup and floating panel reuse the same shared client components (`TranslationGrid`,
`ManualTranslation`, `LookupForm`, `SpeakButton`, `EditNoteDialog`, `HealthIndicator`) and shared
queue dialogs (`PendingDialog`, `SavedDialog`) so extension behavior and layout stay close to the
web client. The popup is 480px wide; the floating panel omits the app header. `LookupForm`
provides the search box, shows a spinner/disabled state during lookup in both popup and panel, and
no provider skeletons render before a lookup. Shared `SentenceWords` chips split multi-word
selections; selecting a word looks up only that word (client and extension reuse it). The selection action
renders the project logo as an inline SVG so it always loads on ordinary pages; toolbar/manifest
PNGs remain in `public/`. The options page also
reuses shared client settings components; extension hooks still supply data through chrome
messages/storage. Theme is stored in extension storage and applied to popup and floating panel;
the panel uses themed CSS variables and the popup Settings control uses a gear icon. Notifications
use the shared toast instead of blocking alerts. Saved extension settings override App server config
defaults, with shared fallback defaults filling any gaps; server defaults are used only when no
settings are saved. Deck and note-type suggestions come from the App server through the background
worker. Saved front/back field values in options are preserved and aligned only when fetched
note-type fields change. The options page opens in a dedicated tab so deck/note-type datalist
autocomplete behaves like the web client. Extension-only layout overrides in
`extension/styles/layout.css` adapt shared row-based lookup styles for the narrow popup and panel;
panel CSS enforces vertical-only scrolling and wraps long content to prevent horizontal overflow.
The language pair is stored as soon as it changes in either surface, so the popup and floating
panel share it without needing a lookup. Bootstrap applies a stored pair only if the user has not
changed one in the meantime. A lookup runs whenever the resolved pair changes, so results always
match the source → target row without a manual refresh.

## Selection action and panel

The content script runs on `<all_urls>`, including local `file://` pages once the user grants
file access. It shows a small
selection action using the bundled app icon for non-empty, non-editable selections, anchored to
the selection. Clicking the icon or
using the context-menu action opens a shadow-root floating panel anchored near the
selection. Multi-word selections render clickable word chips. The panel dismisses on
outside click or Escape. Better Video Player hides every sibling of its stage with
`display:none !important` and re-applies it on DOM mutations, so both overlays mount inside
`.vpe-stage` when present and force `display:block !important` instead of being appended to
`<body>`.
The floating panel is capped at 80vh, scrolls vertically, is positioned
to stay inside the viewport, and wraps long content instead of scrolling horizontally. The panel
injects `extension/styles/index.css` with Vite
`?inline` into the shadow root, replacing `:root` with `:host` for design tokens.

## Sentence link interception

Any anchor whose `href` points to the app's loopback
`http://localhost:3000/sentence/...` (or `https://`, `127.0.0.1`) link opens the same floating
panel in place. The content script cancels that anchor click in the capture phase: Better Video
Player `.vpe-word` cues contribute the visible word, while ordinary links use the decoded path
text. Other templates, such as `http://example.com/${word}`, navigate normally. Right clicks,
modifier clicks and `download` links are left alone.

A checkbox in the popup turns this feature on or off; it is on by default and saved as
`interceptSentenceLinks` in extension settings. Content scripts read the saved value on startup
and follow `chrome.storage.onChanged`, so disabling it lets the next sentence link navigate
normally without reloading the tab.

For local `file://` videos, both extensions need "Allow access to file URLs" enabled on their
`chrome://extensions` detail pages; reload the video tab after granting it.

## Permissions

- `storage`: persist settings, recent words and cached translations.
- `contextMenus`: add the Anki Autoadd selection action.
- `host_permissions`: the origin of `APP_SERVER_URL` plus `/*` only, for the app server. WXT
  generates both this permission and the baked-in URL from the same `.env` value. `<all_urls>` is
  used only for the content script that provides the selection action and player cue panel. No
  permission is granted for translation services, Anki-Connect or AI providers; those are reached
  through the app server.
