# YouTube Auto Summarizer

**Opens YouTube's Ask panel, sends a summary prompt in the selected language, and provides keyboard controls for the panel, live chat, playlist mode and queue.**

| Item | Value |
|---|---|
| Userscript file | [Youtube-Otomatik-Soru-Sordur.js](./Youtube-Otomatik-Soru-Sordur.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Opens YouTube's Ask panel, sends a summary prompt in the selected language, and provides keyboard controls for the panel, live chat, playlist mode and queue.

Alt+S toggles auto-summary; Alt+R runs a summary immediately; Alt+X closes Ask; Alt+C toggles live chat; Alt+Shift+C toggles chat for the current video; Alt+P edits the prompt; Alt+O changes playlist mode; Alt+H prints diagnostics; Alt+Q removes the first queue item.

## Key features

- Automatic summary
- language selection
- custom prompt
- every-video/once-per-playlist mode
- live-chat control
- queue and diagnostics.

## Shortcuts and controls

**Alt+S, Alt+R, Alt+X, Alt+C, Alt+Shift+C, Alt+P, Alt+O, Alt+H, Alt+Q:** Summary and chat controls described below.

- **Alt+S:** Toggle automatic summaries.
- **Alt+R:** Submit a summary immediately.
- **Alt+X:** Close the Ask panel.
- **Alt+C:** Toggle YouTube live chat.
- **Alt+Shift+C:** Toggle live chat for the current video only.
- **Alt+P:** Edit the custom summary prompt.
- **Alt+O:** Change playlist mode (every video / once per playlist).
- **Alt+H:** Print diagnostics to the console.
- **Alt+Q:** Remove the first queue item.

## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Otomatik_Soru_Sordur/Youtube-Otomatik-Soru-Sordur.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Youtube-Otomatik-Soru-Sordur.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Youtube-Otomatik-Soru-Sordur.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Youtube_Otomatik_Soru_Sordur)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Otomatik_Soru_Sordur/Youtube-Otomatik-Soru-Sordur.js)

---

*This document describes Youtube-Otomatik-Soru-Sordur.js specifically. The source file is authoritative for actual behavior and permissions.*
