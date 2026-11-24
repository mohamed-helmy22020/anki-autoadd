# Anki Autoadd

A lookup-and-capture tool for turning text into Anki notes through translation providers. It has a web client and a browser extension that share the same vocabulary.

## Surfaces

**Popup**:
The extension's toolbar panel for entering text and choosing a language pair.
_Avoid_: toolbar window, extension window

**Selection action**:
The icon offered when a user highlights text on a page, which opens the floating panel.
_Avoid_: selection icon, floating button

**Floating panel**:
The window that appears near highlighted text and shows the same lookup result as the popup and the sentence page.
_Avoid_: popup, overlay, tooltip

**Context-menu action**:
The right-click entry that opens the floating panel for the current selection.
_Avoid_: right-click menu item, context menu

## Infrastructure

**App server**:
The service that owns translation providers, Anki access, encryption keys and settings defaults.
_Avoid_: API, backend, localhost server

**Web origin**:
The web app's origin, which can proxy requests to the app server and serve documentation.
_Avoid_: client, frontend, Next.js server

## Credentials

**AI key**:
A user-supplied credential for an AI translation provider; browser surfaces hold only its encrypted form.
_Avoid_: API key, provider token, secret
