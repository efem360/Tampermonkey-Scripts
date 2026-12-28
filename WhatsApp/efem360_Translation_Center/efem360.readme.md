<div align="center">

# ✦ efem360 WhatsApp Translation Center

**A WhatsApp Web userscript that provides per-conversation translation settings, incoming-message translation and a dedicated composer for translating outgoing text.**

[![Platform: WhatsApp](https://img.shields.io/badge/Platform-WhatsApp-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 3.0.6](https://img.shields.io/badge/Version-3.0.6-2563EB?style=for-the-badge)](./efem360-WhatsApp-Translation-Center.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

**Kemal Kalender · efem360**

</div>

---

## 📖 Table of contents

- [1. About the project](#guide-project)
- [2. Features](#guide-features)
- [3. Supported pages and requirements](#guide-requirements)
- [4. Installation and updates](#guide-installation)
- [5. Usage and configuration](#guide-usage)
- [6. Architecture and source reference](#guide-implementation)
  - [Incoming Message Translation](#chapter-implementation-1)
  - [Outgoing Text Translation](#chapter-implementation-2)
  - [Translation Service](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Technical Architecture](#chapter-implementation-5)
  - [Detailed Runtime and Integration Reference](#chapter-implementation-6)
- [7. Permissions, data and privacy](#guide-privacy)
- [8. Compatibility and limitations](#guide-limits)
- [9. Troubleshooting](#guide-troubleshooting)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
- [12. License and project links](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

efem360 WhatsApp Translation Center integrates translation controls into WhatsApp Web. It is designed for conversations where the user regularly communicates in more than one language and wants language preferences to be maintained separately for each chat.

The script adds a translation-settings control to the conversation header. It provides source and target language selection, automatic translation preferences, incoming-message translation, and a dedicated outgoing-text composer.

Translation is performed through Google's public web translation endpoint using the userscript manager's cross-origin request API. It is not an official WhatsApp feature or a guaranteed stable Google developer API.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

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


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://web.whatsapp.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `3.0.6`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-WhatsApp-Translation-Center.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Choose different language pairs in two chats and switch between them.
2. **Expected result.** Each chat restores its pair and the menu stays open during language selection.

<a id="chapter-usage-1"></a>

### Conversation Settings

The translation control is available from the active conversation header.

The settings interface provides:

- Source language selection.
- Target language selection.
- Automatic translation preference.
- Per-conversation configuration.

The default configuration in the source starts with Turkish as the source language and English as the target language. Users can change the values through the interface.

Preferences are stored through Tampermonkey's value storage API. The storage key is derived from the visible chat name.

#### Per-Chat Storage Behavior

The script uses `GM_getValue` and `GM_setValue` to retain translation preferences.

Because the visible conversation name is used as part of the key, conversations with identical visible names may share the same stored preferences. The script does not use a guaranteed unique WhatsApp conversation identifier for this key in the documented implementation.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Incoming Message Translation

Incoming translation is initiated by clicking a message when the relevant automatic translation behavior is enabled.

The script reads the message text from WhatsApp's rendered interface and sends the text with the selected language parameters to the translation endpoint.

The translated result is displayed in the conversation UI. This is an interaction-driven feature; the script does not continuously translate every incoming message in the background.

<a id="chapter-implementation-2"></a>

### Outgoing Text Translation

The script provides a dedicated text composer associated with its translation interface.

The outgoing workflow is:

1. Enter text in the dedicated composer.
2. The script waits for the configured debounce interval.
3. The text is sent to the translation service.
4. The translated result is prepared for the WhatsApp composer.
5. Enter attempts to send the translated text through WhatsApp's normal send control.
6. Shift+Enter inserts a line break instead of triggering the send action.

The send attempt depends on the current WhatsApp Web interface and the ability to locate the expected composer and send button. The script does not bypass WhatsApp's delivery system.

<a id="chapter-implementation-3"></a>

### Translation Service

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

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://web.whatsapp.com/*` |
| Version | `3.0.6` |
| Execution timing | `document-idle` |
| Grants | `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest` |
| Network permission | `translate.googleapis.com` |
| Frame behavior | `@noframes` |
| External library | None declared |

<a id="chapter-implementation-5"></a>

### Technical Architecture

#### WhatsApp DOM Integration

The script locates the active conversation header, incoming message elements, and message-composer controls through WhatsApp Web's DOM.

Because WhatsApp Web updates its interface without a full page reload, the userscript observes DOM changes and rechecks the relevant interface elements.

Selectors and accessibility attributes are implementation details of WhatsApp Web and may change over time.

#### Translation Requests

Translation requests are issued through `GM_xmlhttpRequest`, which allows the userscript to contact the declared translation host.

The source and target language values and the text to be translated are sent as request parameters. The response is parsed and the translated text is returned to the script's UI logic.

#### Input Debouncing

Outgoing text input uses a debounce delay of 800 milliseconds. This reduces the number of translation requests while the user is actively typing.

A request timeout is configured so a stalled translation request does not remain pending indefinitely.

#### Persistent Preferences

Per-chat language preferences are stored through the userscript manager. These values are not stored in a project-owned cloud database.

Incoming translation results may be cached during the current page session to avoid repeating the same translation operation.

<a id="chapter-implementation-6"></a>

### Detailed Runtime and Integration Reference

#### Runtime Scope

The userscript is matched to `https://web.whatsapp.com/*` and starts at `document-idle`. It is configured with `@noframes`, so its page-level integration is intended for the top-level WhatsApp Web document rather than embedded frames.

The current source metadata declares version `3.0.6`, the storage APIs `GM_getValue` and `GM_setValue`, and the network permission `GM_xmlhttpRequest` for `translate.googleapis.com`.

#### Default Configuration

| Setting | Source default | Effect |
|---|---:|---|
| Source language | `tr` | Initial source-language selection |
| Target language | `en` | Initial translation target |
| Minimum text length | `2` | Ignores shorter input |
| Input debounce | `800 ms` | Waits for typing to pause before requesting a translation |
| Request timeout | `15,000 ms` | Bounds a translation request |
| Debug mode | `false` | Keeps diagnostic logging disabled by default |

These are source defaults, not guarantees that every conversation uses the same language pair. The interface and saved conversation settings determine the active values.

#### Supported Language Selection

The source contains a language-code catalogue used by the interface. The catalogue includes regional variants where the translation service distinguishes them. The selected source and target language codes are sent with each translation request; the userscript does not perform its own machine-translation model inference.

#### Incoming-Message Processing

The incoming-message path is tied to the currently open WhatsApp conversation. The script identifies the active conversation, reads eligible message text from the page, and uses the selected per-conversation language settings to request a translation. Translation output is displayed in the conversation UI as an additional presentation layer; it does not replace the original WhatsApp message stored by the service.

Dynamic conversation rendering means message elements may appear after the initial page load. The implementation therefore observes WhatsApp's changing DOM and attaches its behavior when the relevant conversation elements become available.

#### Outgoing-Text Processing

Outgoing translation uses a separate translation interface associated with the active conversation. Text entered there is translated using the selected language pair and then made available to the WhatsApp composition workflow. The user remains responsible for reviewing the translated text and deciding whether to send it. The translation feature does not establish that a recipient has received or read a message.

#### Translation Request and Network Boundary

The configured endpoint is:

`https://translate.googleapis.com/translate_a/single`

The request is made through the userscript manager's cross-origin request capability, permitted by `@connect translate.googleapis.com`. This means text selected for translation is transmitted to Google's translation endpoint. Do not enter passwords, authentication codes, payment details, or other information that should not be disclosed to an external translation provider.

The userscript does not operate a project-owned translation server. Availability, response format, rate limits, and service terms are controlled by the external provider and may change independently of this repository.

#### Per-Conversation Persistence

The script uses the userscript manager's value store through `GM_getValue` and `GM_setValue`. Conversation-specific settings are kept separately so that a language preference selected in one chat does not automatically become the preference for every other chat. These settings are distinct from WhatsApp's own message history and contact database.

Removing the userscript or clearing its manager storage can remove saved preferences. It does not delete WhatsApp messages from WhatsApp's service.

#### Page Integration Points

The source contains selectors and integration points for the active conversation header, main chat region, message text, footer, and editable composer. These include `header[data-testid]`, `#main header`, `#main footer`, `[contenteditable]`, and the script's own `.ef360-` interface elements.

WhatsApp Web is a frequently updated single-page application. These selectors are implementation details, not a stable public API. A WhatsApp interface update can require selector and event-flow adjustments.

#### Permission and Data-Flow Summary

| Capability | Why it is used |
|---|---|
| `GM_getValue` | Read saved conversation settings |
| `GM_setValue` | Persist conversation settings |
| `GM_xmlhttpRequest` | Send translation requests to the declared provider |
| `@connect translate.googleapis.com` | Authorize the translation host |
| DOM observation | Detect newly rendered chats and messages |
| Editable composer integration | Present translated outgoing text in the chat workflow |

No browser address-book permission is declared. The script does not need access to the device's contacts to translate a conversation.

#### Failure Modes and Recovery

- If translation requests fail, check that the userscript manager allows the declared host and that the translation endpoint is reachable.
- If a translated message does not appear, confirm that the correct conversation is open and that the selected source and target languages are valid.
- If the translation panel or button is missing, reload WhatsApp Web and check whether its header, footer, or editable composer structure has changed.
- If the wrong conversation preference appears, switch to another chat and return, then verify that the active conversation identity is being detected correctly.
- If a request times out, retry after the external service is available; repeated rapid retries are not a substitute for the service's rate limits.

#### Manual Regression Checklist

After changing the source, verify the following in a test conversation:

1. The interface is inserted once and is not duplicated after WhatsApp re-renders the page.
2. The selected language pair remains associated with the intended conversation.
3. Incoming messages are translated without replacing their original text.
4. Short messages below the configured minimum are handled as expected.
5. Typing pauses trigger debounced requests rather than a request for every keystroke.
6. Outgoing translated text is placed in the intended composition workflow.
7. The user can review the translated text before sending.
8. A failed or timed-out request does not leave the interface permanently busy.
9. Switching conversations does not leak one chat's language settings into another.
10. The original WhatsApp send controls and normal keyboard behavior remain usable.

This is a maintenance checklist, not a claim that these cases have all been executed in a live WhatsApp session.

#### Compatibility and Maintenance Notes

Keep the userscript metadata, language catalogue, request timeout, debounce interval, and conversation identity strategy synchronized with the implementation. When WhatsApp changes its DOM, re-check the header, message container, footer, and composer selectors together; changing only one selector can leave the interface partially initialized.

When the translation provider changes its response format or availability, update the response parser and this document together. Do not describe the translation endpoint as an official WhatsApp API: it is a separate external service.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | `translate.googleapis.com` |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Permissions and External Communication

The userscript declares:

- `GM_setValue` for storing per-chat preferences.
- `GM_getValue` for reading saved preferences.
- `GM_xmlhttpRequest` for translation requests.
- `@connect translate.googleapis.com` for the translation host.

The text submitted for translation is transmitted to Google's translation service. Do not submit confidential, personal, financial, legal, or otherwise sensitive message content unless you are comfortable sending it to that third party.

WhatsApp messages remain subject to WhatsApp's own service behavior. The translation request is a separate communication with Google.

<a id="chapter-privacy-2"></a>

### Privacy and Data Handling

- The script does not define a separate user account system.
- It does not create a project-owned translation backend.
- Per-chat language preferences are stored in the userscript manager.
- Message text submitted for translation is sent to Google's translation endpoint.
- Translation results are displayed in the browser interface.
- The script does not claim that message text is processed only locally.

The privacy characteristics of Google's translation service are governed by Google's applicable terms and policies. The privacy characteristics of WhatsApp are governed by WhatsApp/Meta.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets WhatsApp Web at `web.whatsapp.com`. It depends on the current conversation header, message layout, and composer structure.

WhatsApp Web is a dynamic application. Changes to its DOM, accessibility labels, message rendering, or send-button behavior may require updates.

The translation request also depends on the availability and response format of the Google Translate web endpoint.

<a id="chapter-limits-2"></a>

### Limitations

1. **Unofficial translation endpoint:** The Google Translate web endpoint is not a guaranteed stable public developer API.
2. **Internet required:** Translation cannot complete without access to the endpoint.
3. **Third-party processing:** Text submitted for translation leaves the local browser and is sent to Google.
4. **Visible-name storage key:** Chats with identical visible names may share language preferences.
5. **Incoming interaction:** Incoming messages are translated through the configured click interaction; the script does not silently translate every message continuously.
6. **DOM dependency:** WhatsApp UI changes may affect header controls, message detection, or composer integration.
7. **Send dependency:** Sending relies on the current WhatsApp composer and send control being available.
8. **No delivery guarantee:** An attempted send is not proof that a message was delivered or read.
9. **No official affiliation:** This is an independent userscript and is not an official WhatsApp or Meta product.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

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


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Choose different language pairs in two chats and switch between them. Each chat restores its pair and the menu stays open during language selection. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the source metadata and documented behavior. It does not claim that every language pair, WhatsApp conversation type, or current Google endpoint response has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the incoming-message and outgoing-composer workflows distinct.
- Document any changes to language defaults or the language list.
- Recheck the storage key strategy if chat identity handling changes.
- Preserve the debounce and timeout behavior or update this document when they change.
- Verify that translation text is inserted into the intended WhatsApp composer.
- Recheck the Enter and Shift+Enter behavior after WhatsApp UI updates.
- Keep the third-party data-processing disclosure accurate.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 3.0.6 | Keeps a single settings menu when the conversation header is rebuilt. |
| 3.0.5 | Previous version with per-chat preferences, incoming-message translation, dedicated outgoing composer, debounced translation requests and WhatsApp send integration. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-WhatsApp-Translation-Center.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-WhatsApp-Translation-Center.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 WhatsApp Çeviri Merkezi` |
| Version | `3.0.6` |
| Matched URLs | `https://web.whatsapp.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM_setValue`<br>`GM_getValue`<br>`GM_xmlhttpRequest` |
| External connection permissions | `translate.googleapis.com` |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/WhatsApp/efem360_Translation_Center` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js` |
