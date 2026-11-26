# ADR 0002: WXT + React MV3 extension with `<all_urls>` content script

## Status

Accepted

## Context

The extension must offer a selection action on any page, intercept loopback sentence links
on ordinary pages and local video files, and run all server calls from a background service worker.
It needs a framework and a permission model that keeps translation services, Anki-Connect
and AI providers off the permission list.

## Decision

Build the extension with WXT and React as a Manifest V3 extension. Grant
`<all_urls>` to the one content script that provides the selection action and
sentence link interception, and narrow `host_permissions` to the app server only
(both loopback spellings at a fixed port). The background service worker is the
sole network caller; UI surfaces message it. No host permission is granted for
translation services, Anki-Connect or AI providers, and the app server keeps no
CORS middleware.

## Consequences

- The selection action and sentence panel work on any page without per-site prompts.
- Local `file://` videos require the user to turn on Chrome's "Allow access to file URLs"
  for the extension, then reload the video tab; no extra manifest host permission is added.
- Only the app server is reachable from the extension.
- Page-level CORS cannot block lookups because fetches run in the worker.
- Install-time permission prompts are limited to the app server host.
