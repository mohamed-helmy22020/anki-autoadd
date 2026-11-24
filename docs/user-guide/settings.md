# Settings

Open **Settings** in the header. Changes are kept in a draft until you press **Save**; **Cancel**
discards them and **Reset** fills the form with the first-run defaults from `.env`. Saving shows a
toast and closes the dialog.

All settings are per browser. The server never stores them; it only supplies defaults.

## Translation

| Field | Meaning |
| --- | --- |
| Providers | Checkboxes for LibreTranslate, Google Translate, Bing Translate, and AI Translate. At least one must stay on. |
| Main translation provider | Which enabled provider is shown first. |
| Number of alternatives | How many LibreTranslate alternatives to request, `0`–`5`. |

A disabled provider is not called at all and its card is hidden. See
[Translations](translations.md).

## AI translation

| Field | Meaning |
| --- | --- |
| Service | Ollama, OpenAI, OpenRouter, Groq, LM Studio, or a custom OpenAI-compatible endpoint. |
| Model | Model name sent to the provider. Suggestions follow the selected service. |
| Base URL | Endpoint root, e.g. `http://localhost:11434` or `https://api.openai.com/v1`. |
| API key | Required by cloud services; not needed for Ollama or LM Studio. Stored only in this browser. |

Changing **Service** fills in that service's default base URL and model. You can still edit both
fields, for example to use a self-hosted OpenAI-compatible server. AI requests go through the
Express app server, so the browser never calls the provider directly. When you enter an API key,
the browser sends it once to the app server for encryption and stores only the returned
ciphertext; it never holds plaintext or an encryption key.

## Anki

| Field | Meaning |
| --- | --- |
| Deck | The target deck. Suggestions come from Anki; you can also type a name. |
| Note type | The note type to create. Suggestions come from Anki; typing is allowed. |
| Front field | The field that receives the word. |
| Back field | The field that receives the translation. |
| Tags | Comma-separated tags for every new note. Leave empty for none. |

Field lists come from the selected note type and load as you type. If they cannot load, type the
field names manually; the inputs still work. When you change the note type, the chosen fields are
re-aligned to names that exist in the new type, or reset to its first and second fields.

Front and back must be different, and the deck and note type cannot be blank. A missing deck is an
error at add time; the app never creates one.

## Speech

- **Voice for source language** and **Voice for target language** — *Automatic* or a voice your
  browser provides for that language.
- **Rate** `0.5`–`2`, **Pitch** `0`–`2`, **Volume** `0`–`1`.

These control the speaker buttons on the lookup page. At volume `0` the button reports that sound
is muted instead of playing. See [Themes and pronunciation](themes-and-speech.md).

## History

**Clear recent words** empties the recent-lookup list shown on the home page. It does not touch
pending or saved notes.

## Validation

Saving is refused with a message next to the form when:

- the source and target languages are the same or missing;
- the deck, note type, or either field is blank;
- the front and back fields are the same;
- no provider is enabled;
- the alternative count is outside `0`–`5`, or a speech value is out of range.

Out-of-range numbers are clamped to the nearest allowed value before saving.

## Where settings live

Settings are stored under `anki-autoadd.settings.v1` in `localStorage` and sent with every Anki
add. A different browser, a different origin, or cleared site data starts again from the `.env`
defaults. The key list is in
[Configuration](../reference/configuration.md#browser-storage).
