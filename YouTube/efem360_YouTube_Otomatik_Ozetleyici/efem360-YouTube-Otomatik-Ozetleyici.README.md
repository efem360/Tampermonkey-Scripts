# YouTube Auto Summarizer

**Automatically opens YouTube's Ask panel and submits a video-summary prompt. Alt-key combinations control automation, immediate summaries, the panel and live chat.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Otomatik-Ozetleyici.js](./efem360-YouTube-Otomatik-Ozetleyici.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Automatically opens YouTube's Ask panel and submits a video-summary prompt. Alt-key combinations control automation, immediate summaries, the panel and live chat.

Alt+S toggles auto-summary; Alt+R runs immediately; Alt+X closes the panel; Alt+C toggles live chat; Alt+Shift+C toggles chat for the current video; Alt+P custom prompt; Alt+O playlist mode; Alt+H console diagnostics; Alt+Q removes the first queue item.

## Key features

- Alt shortcuts
- automatic summary
- language selection
- custom prompt
- playlist mode
- live-chat visibility
- queue management.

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
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Otomatik_Ozetleyici/efem360-YouTube-Otomatik-Ozetleyici.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Otomatik-Ozetleyici.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Otomatik-Ozetleyici.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Otomatik_Ozetleyici)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Otomatik_Ozetleyici/efem360-YouTube-Otomatik-Ozetleyici.js)

---

*This document describes efem360-YouTube-Otomatik-Ozetleyici.js specifically. The source file is authoritative for actual behavior and permissions.*
