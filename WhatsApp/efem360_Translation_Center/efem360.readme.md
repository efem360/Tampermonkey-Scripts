<div align="center">

# ✦ efem360 WhatsApp Translation Center

### Per-Chat Language Preferences and Message Translation

**A WhatsApp Web userscript that provides per-conversation translation settings, incoming-message translation and a dedicated composer for translating outgoing text.**

[![Platform](https://img.shields.io/badge/Platform-WhatsApp%20Web-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://web.whatsapp.com/)
[![Version](https://img.shields.io/badge/Version-3.0.5-2563EB?style=for-the-badge)](./efem360-WhatsApp-Translation-Center.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

</div>

---

## Overview

efem360 WhatsApp Translation Center integrates translation controls into WhatsApp Web. It is designed for conversations where the user regularly communicates in more than one language and wants language preferences to be maintained separately for each chat.

The script adds a translation-settings control to the conversation header. It provides source and target language selection, automatic translation preferences, incoming-message translation, and a dedicated outgoing-text composer.

Translation is performed through Google's public web translation endpoint using the userscript manager's cross-origin request API. It is not an official WhatsApp feature or a guaranteed stable Google developer API.

## Main Features

- Adds a translation control to the active conversation header.
- Provides source-language and target-language selectors.
- Includes a broad list of language choices.
- Stores language preferences separately using the visible conversation name as part of the storage key.
- Supports automatic translation settings.
- Translates an incoming message when the user clicks the message and translation is enabled.
- Provides a dedicated composer for outgoing text.
- Debounces outgoing text input before requesting translation.
- Can place the translated result into WhatsApp's message composer.
- Uses Enter to attempt sending the translated message.
- Uses Shift+Enter to insert a line break in the dedicated composer.
- Observes WhatsApp's dynamic interface and restores controls when relevant elements are rebuilt.

## Conversation Settings

The translation control is available from the active conversation header.

The settings interface provides:

- Source language selection.
- Target language selection.
- Automatic translation preference.
- Per-conversation configuration.

The default configuration in the source starts with Turkish as the source language and English as the target language. Users can change the values through the interface.

Preferences are stored through Tampermonkey's value storage API. The storage key is derived from the visible chat name.

### Per-Chat Storage Behavior

The script uses `GM_getValue` and `GM_setValue` to retain translation preferences.

Because the visible conversation name is used as part of the key, conversations with identical visible names may share the same stored preferences. The script does not use a guaranteed unique WhatsApp conversation identifier for this key in the documented implementation.

## Incoming Message Translation

Incoming translation is initiated by clicking a message when the relevant automatic translation behavior is enabled.

The script reads the message text from WhatsApp's rendered interface and sends the text with the selected language parameters to the translation endpoint.

The translated result is displayed in the conversation UI. This is an interaction-driven feature; the script does not continuously translate every incoming message in the background.

## Outgoing Text Translation

The script provides a dedicated text composer associated with its translation interface.

The outgoing workflow is:

1. Enter text in the dedicated composer.
2. The script waits for the configured debounce interval.
3. The text is sent to the translation service.
4. The translated result is prepared for the WhatsApp composer.
5. Enter attempts to send the translated text through WhatsApp's normal send control.
6. Shift+Enter inserts a line break instead of triggering the send action.

The send attempt depends on the current WhatsApp Web interface and the ability to locate the expected composer and send button. The script does not bypass WhatsApp's delivery system.

## Translation Service

The source uses the following endpoint:

`https://translate.googleapis.com/translate_a/single`

Requests are sent with Tampermonkey's `GM_xmlhttpRequest` API.

The configured request behavior includes:

| Setting | Value |
|---|---|
| Default source language | `tr` |
| Default target language | `en` |
| Minimum text length | 2 characters |
| Input debounce | 800 ms |
| Request timeout | 15,000 ms |
| Translation endpoint | Google Translate web endpoint |

The endpoint is used as a web service endpoint by the userscript. It is not presented as an official, versioned Google Cloud Translation API.

## Installation

1. Install and enable a userscript manager that supports the declared GM APIs.
2. Open the source file linked below.
3. Add the userscript to your manager.
4. Approve the requested cross-origin request permission.
5. Reload WhatsApp Web.
6. Open a conversation and use the translation control in the header.

[Install / open the userscript source](./efem360-WhatsApp-Translation-Center.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://web.whatsapp.com/*` |
| Version | `3.0.5` |
| Execution timing | `document-idle` |
| Grants | `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest` |
| Network permission | `translate.googleapis.com` |
| Frame behavior | `@noframes` |
| External library | None declared |

## Technical Architecture

### WhatsApp DOM Integration

The script locates the active conversation header, incoming message elements, and message-composer controls through WhatsApp Web's DOM.

Because WhatsApp Web updates its interface without a full page reload, the userscript observes DOM changes and rechecks the relevant interface elements.

Selectors and accessibility attributes are implementation details of WhatsApp Web and may change over time.

### Translation Requests

Translation requests are issued through `GM_xmlhttpRequest`, which allows the userscript to contact the declared translation host.

The source and target language values and the text to be translated are sent as request parameters. The response is parsed and the translated text is returned to the script's UI logic.

### Input Debouncing

Outgoing text input uses a debounce delay of 800 milliseconds. This reduces the number of translation requests while the user is actively typing.

A request timeout is configured so a stalled translation request does not remain pending indefinitely.

### Persistent Preferences

Per-chat language preferences are stored through the userscript manager. These values are not stored in a project-owned cloud database.

Incoming translation results may be cached during the current page session to avoid repeating the same translation operation.

## Permissions and External Communication

The userscript declares:

- `GM_setValue` for storing per-chat preferences.
- `GM_getValue` for reading saved preferences.
- `GM_xmlhttpRequest` for translation requests.
- `@connect translate.googleapis.com` for the translation host.

The text submitted for translation is transmitted to Google's translation service. Do not submit confidential, personal, financial, legal, or otherwise sensitive message content unless you are comfortable sending it to that third party.

WhatsApp messages remain subject to WhatsApp's own service behavior. The translation request is a separate communication with Google.

## Privacy and Data Handling

- The script does not define a separate user account system.
- It does not create a project-owned translation backend.
- Per-chat language preferences are stored in the userscript manager.
- Message text submitted for translation is sent to Google's translation endpoint.
- Translation results are displayed in the browser interface.
- The script does not claim that message text is processed only locally.

The privacy characteristics of Google's translation service are governed by Google's applicable terms and policies. The privacy characteristics of WhatsApp are governed by WhatsApp/Meta.

## Compatibility

The script targets WhatsApp Web at `web.whatsapp.com`. It depends on the current conversation header, message layout, and composer structure.

WhatsApp Web is a dynamic application. Changes to its DOM, accessibility labels, message rendering, or send-button behavior may require updates.

The translation request also depends on the availability and response format of the Google Translate web endpoint.

## Limitations

1. **Unofficial translation endpoint:** The Google Translate web endpoint is not a guaranteed stable public developer API.
2. **Internet required:** Translation cannot complete without access to the endpoint.
3. **Third-party processing:** Text submitted for translation leaves the local browser and is sent to Google.
4. **Visible-name storage key:** Chats with identical visible names may share language preferences.
5. **Incoming interaction:** Incoming messages are translated through the configured click interaction; the script does not silently translate every message continuously.
6. **DOM dependency:** WhatsApp UI changes may affect header controls, message detection, or composer integration.
7. **Send dependency:** Sending relies on the current WhatsApp composer and send control being available.
8. **No delivery guarantee:** An attempted send is not proof that a message was delivered or read.
9. **No official affiliation:** This is an independent userscript and is not an official WhatsApp or Meta product.

## Troubleshooting

**The translation control is missing**

- Confirm that the userscript is enabled.
- Reload WhatsApp Web.
- Open a conversation and inspect its header.
- Check whether WhatsApp changed the conversation header structure.

**Translation does not return a result**

- Confirm that the browser can reach the translation endpoint.
- Check the userscript manager's cross-origin request permission.
- Verify that the source and target languages are selected.
- Check for network errors or request timeouts.

**The wrong language is used**

- Open the conversation's translation settings.
- Check the selected source and target language.
- Remember that preferences are keyed using the visible chat name.

**The translated text is not sent**

- Confirm that WhatsApp's normal message composer is available.
- Check whether the send button is visible and enabled.
- Remember that Enter triggers an attempt; it does not guarantee delivery.

## Development and Maintenance

When updating this script:

- Keep the incoming-message and outgoing-composer workflows distinct.
- Document any changes to language defaults or the language list.
- Recheck the storage key strategy if chat identity handling changes.
- Preserve the debounce and timeout behavior or update this document when they change.
- Verify that translation text is inserted into the intended WhatsApp composer.
- Recheck the Enter and Shift+Enter behavior after WhatsApp UI updates.
- Keep the third-party data-processing disclosure accurate.

## Verification Status

This document reflects the source metadata and documented behavior. It does not claim that every language pair, WhatsApp conversation type, or current Google endpoint response has been tested live.

## Version History

| Version | Notes |
|---|---|
| 3.0.5 | Current documented version with per-chat preferences, incoming-message translation, dedicated outgoing composer, debounced translation requests and WhatsApp send integration. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Project Links

- [Userscript source](./efem360-WhatsApp-Translation-Center.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
