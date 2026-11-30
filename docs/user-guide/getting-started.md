# Getting started

Anki Autoadd runs on your own machine. It needs Node.js, a LibreTranslate instance, and Anki with
the Anki-Connect add-on. Google Translate and Bing Translate work without setup, but they are
optional and can be switched off.

## Requirements

- Node.js 20 or newer and npm.
- [LibreTranslate](https://libretranslate.com), by default at `http://localhost:5000`. The app uses
  it for the main translation and its alternatives.
- Anki desktop with [Anki-Connect](https://git.sr.ht/~foosoft/anki-connect) enabled, by default at
  `http://localhost:8765`.

> [!IMPORTANT]
> The app uses the Anki-Connect **v1 JSON-RPC API** at `/api/v1`. It needs Anki 26.08 or newer and
> a recent Anki-Connect build. The legacy API at `/` is not used.

## Install

```bash
git clone <your-repository-url> anki-autoadd
cd anki-autoadd
npm install
cp .env.example .env
```

`npm install` installs all four npm workspaces: `shared`, `client`, `server`, and `extension`.
Adjust `.env` if your services
run elsewhere; see [Configuration](../reference/configuration.md).

## Run in development

```bash
npm run dev
```

This starts two processes:

| Process | Port | Role |
| --- | --- | --- |
| Next.js client | `3000` | Serves the pages and proxies `/api` to the Express server |
| Express API | `5011` (`PORT` in `.env`) | Talks to LibreTranslate, Google, Bing, and Anki-Connect |

Open <http://localhost:3000>. Editing files reloads both sides; the server restarts on change.

Start your services before the app:

```bash
# LibreTranslate, for example with Docker
docker run -d --name libretranslate -p 5000:5000 libretranslate/libretranslate

# Anki-Connect is an add-on: keep Anki open with the add-on enabled.
```

The header shows one dot per service. Green means reachable; hovering a red dot shows the error.

## Your first lookup

1. Type a word, for example `serendipity`, and press **Translate**.
2. The app opens `/sentence/serendipity` and shows a card for each enabled provider.
3. Pick a translation and press **Add to Anki** on its card.
4. Open **Settings** first if the default deck, note type, or fields do not match your collection.

For a full sentence, paste the sentence instead: every word becomes clickable and you can translate
one word at a time. See [Sentence and word lookups](sentence-lookup.md).

## Production

```bash
npm run build
npm start
```

`npm start` runs the built Next.js client on `3000` and the Express API at `APP_SERVER_URL`, just
like development. Both must be reachable for the app to work, because the client's `/api` requests
are rewritten to that URL.

## Next steps

- [Home page](home-page.md) — what the first screen offers.
- [Settings](settings.md) — deck, note type, fields, tags, providers, and speech.
- The whole documentation set is also rendered inside the app at <http://localhost:3000/docs>.
