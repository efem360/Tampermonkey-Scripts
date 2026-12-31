# ✦ efem360 Gmail History Search

**Find past conversations from a visible email address in Gmail or Google Contacts.** A free, open-source userscript by Kemal Kalender (efem360).

**Version 4.2.2 · GPL-3.0-only · No privileged userscript APIs**

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Search-Gmail-History/Search-Gmail-History.js) · [Source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Search-Gmail-History/Search-Gmail-History.js) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Search-Gmail-History/efem360.readme.tr.md) · [Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)

## 🔎 Features and usage

The script adds a small envelope control beside recognized email-address elements and mail links. It uses Gmail's existing search interface or opens the official Gmail search URL; it does not independently fetch messages from an API.

| Action | Behavior |
|---|---|
| Click or Enter/Space | Search all conversations with the selected address. |
| Ctrl/Command + click | Request the search in a new Gmail tab. |
| Right click | Choose all, received (`from:`), sent (`to:`), new tab or copy address. |
| Google Contacts | Explicit search actions open the official Gmail search page in a new tab. |

Gmail retains its current numeric account route when available. On Contacts, a numeric account path or `authuser` is used when present; otherwise the default Gmail account is used. New tabs use `noopener,noreferrer`. Relevant page changes are monitored, scanning pauses in hidden tabs, duplicate controls are avoided and editable mail links are skipped. There is no automatic search in response to cross-window messages.

## 🚀 Installation and compatibility

1. Install a compatible manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [stable installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Search-Gmail-History/Search-Gmail-History.js) and review the metadata.
3. Reload Gmail or Google Contacts and use the envelope control beside a recognized address.

| Setting | Value |
|---|---|
| Matches | `https://mail.google.com/*`, `https://contacts.google.com/*` |
| Excluded | Gmail blank/help routes |
| Runtime | `document-idle`, `@grant none` |

Google's markup and browser clipboard/popup settings may affect the feature. If the control is missing, reload and check that the address is visible in a supported layout.

## 🔐 Privacy

Visible address elements and mail links are read locally to add controls. The script does not independently fetch message bodies or attachments, send messages, modify contacts, collect analytics or upload addresses to third-party servers. A Gmail search or clipboard copy requires explicit user action.

## 🧪 Verification and history

- **4.2.2:** Removed unsolicited Contacts message listener and unused privileged style grant; explicit Contacts search-tab routing, opener isolation, bilingual metadata, stable publication scope.
- **4.2.1:** Previous Gmail history search, received/sent modes, clipboard, keyboard and dynamic address support.

Controlled synthetic JavaScript checks passed for explicit Gmail and Contacts searches, sent/received queries, account routing, no unsolicited message-triggered search and isolated new-tab flags. No real Gmail account, message retrieval/send or userscript-manager execution was performed.

## 📄 License

Copyright © 2026 Kemal Kalender (efem360). Original project code is licensed under [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE). The project is not affiliated with Google.
