# Home page

The home page is the starting point at <http://localhost:3000>. It has one job: turn what you type
into a lookup.

## The lookup form

| Control | What it does |
| --- | --- |
| Source language | `Detect language` plus Arabic, Chinese, English, French, German, Japanese, and Spanish. Type in either language box to filter the list. |
| Target language | Arabic, Chinese, English, French, German, Japanese, or Spanish. Type in either language box to filter the list. |
| Word field | The word or sentence to translate. The button stays disabled while it is empty. |
| **Translate** | Opens the lookup page for that text. |

Pressing Enter in the field submits the form too. The chosen pair is written into the URL, so a
lookup can be bookmarked or reopened later. Changing the target language also remembers it as your
recent target; the next visit and the next lookup start there.

Everything you type is treated as a sentence, even a single word. See
[Sentence and word lookups](sentence-lookup.md).

## Recent words

After a translation loads, the word is added to a local list of recent lookups, at most eight
entries. The home page shows only the entries that match the language pair currently selected; the
list is empty when you switch to a pair you have not used.

- Click a chip to run that lookup again with the current pair.
- Clear the whole list with **Clear recent words** in **Settings → History**.

Recent words live in your browser, not on the server. See
[Configuration](../reference/configuration.md#browser-storage).

## Service warnings

The header always shows a LibreTranslate dot and an Anki dot. On the home page a banner appears
when a service is unreachable, so you know before you start whether a lookup can succeed or an
Anki add will be queued.

- A red **LibreTranslate** dot means lookups cannot load from that provider. Google and Bing may
  still work.
- A red **Anki** dot means adds cannot be created right now. The app queues them instead; see
  [Pending and saved notes](pending-and-saved.md).

The status refreshes every 30 seconds, and the server caches upstream checks for 10 seconds.

## Header and other pages

The header also holds the theme toggle, the pending and saved counters (only visible when they are
non-zero), and the **Settings** button. Unknown URLs show a *Page not found* screen with a link
back to the lookup.
