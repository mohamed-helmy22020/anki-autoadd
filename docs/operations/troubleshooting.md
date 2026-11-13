# Troubleshooting

## The header dots are red

Hover a dot to see the error the server recorded.

| Dot | Check |
| --- | --- |
| LibreTranslate | The instance is running at `LIBRETRANSLATE_URL` and answers `GET /languages`. |
| Anki | Anki desktop is open, Anki-Connect is installed and enabled, and `ANKI_CONNECT_URL` is right. |

Check the server output too: upstream failures are logged with the request that caused them. The
health result is cached for ten seconds, so a fix can take a moment to show.

## "Could not reach the app server. Is it running?"

The browser could not reach `/api`. Start `npm run dev` or `npm start`, confirm the API is on
`3001`, and confirm `client/next.config.js` still rewrites `/api` to that port.

## Every translation card shows an error

The providers were reached but all failed. Open the error on a card:

- **LibreTranslate returned HTTP 4xx** — often a missing or wrong `LIBRETRANSLATE_API_KEY`.
- **Timeout or `fetch failed`** — the instance is down or the URL is wrong.
- **No translation returned** — the provider had nothing for that text or language pair.

Disable a provider that is permanently unavailable in **Settings → Translation**; the others keep
working. With no provider enabled, saving settings is refused.

## "This card already exists in Anki"

Anki matched the note's first field against an existing note of the same type. Use **Edit & Add** to
change the front text, choose a different note type, or accept that the card is already there. The
app does not force duplicates in.

## "Deck not found" or "note type not found"

The app never creates decks or note types. Create them in Anki first, reopen Settings so the
suggestions refresh, and pick the exact name. Names are case-sensitive.

## The field lists never load

Anki-Connect could not return the note type. The inputs still accept typed names, so enter the field
names from Anki manually. Changing the note type later may reset the fields.

## Adds are stuck at "Queued"

The queue retries when Anki becomes reachable and when the page reloads. Fix the Anki dot first,
then press **Retry** in the pending dialog. A note that Anki rejects as a duplicate is removed
instead of retried; other errors stay until they are fixed or the entry is deleted.

## Settings do not stick

Settings are per browser and per origin. Check that you are on the same origin as before
(`localhost:3000` versus `127.0.0.1:3000` are different), that site data is not being cleared, and
that the browser allows `localStorage`. Private windows usually drop it when closed.

## Nothing is spoken

Speech synthesis comes from the browser and the operating system. Confirm the browser supports it,
install a system voice for the language, and reload the page. Check **Settings → Speech**: volume
`0` mutes playback deliberately, and a pinned voice that no longer exists can fail.

## Ports are already in use

Stop the other process or change the ports. Changing the API port also means updating the rewrite in
`client/next.config.js`; changing the client port only affects the URL you open.

## Anki-Connect rejects the key or origin

A `401` means `ANKI_CONNECT_API_KEY` does not match Anki-Connect's configured key. A `403` means
Anki-Connect refused the request origin; if you put a proxy in front of it, allow the proxy's origin
in the add-on configuration and make sure it forwards `POST /api/v1`.
