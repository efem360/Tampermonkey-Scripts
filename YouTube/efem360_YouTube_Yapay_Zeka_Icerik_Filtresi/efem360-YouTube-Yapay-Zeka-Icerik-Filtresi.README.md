# AI-Generated Content Filter

**Filters videos and Shorts by the “Made with AI” label, allowing matching content to be hidden, dimmed or shown exclusively.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js](./efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Filters videos and Shorts by the “Made with AI” label, allowing matching content to be hidden, dimmed or shown exclusively.

Enable the filter and choose its behavior in the script's YouTube settings UI. Settings and a version stamp are stored in userscript storage; cross-tab synchronization may poll when storage-change events are unavailable.

## Key features

- AI-label detection
- hide/dim/show-only matching modes
- persisted settings
- cross-tab synchronization.

## Shortcuts and controls

**Keyboard shortcut:** Use the userscript menu command; no additional key combination is documented.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Yapay_Zeka_Icerik_Filtresi/efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Yapay_Zeka_Icerik_Filtresi)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Yapay_Zeka_Icerik_Filtresi/efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js)

---

*This document describes efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js specifically. The source file is authoritative for actual behavior and permissions.*
