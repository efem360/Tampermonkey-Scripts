# Hide Live Chat by Default

**Starts YouTube live-chat panels collapsed by default and attempts to preserve the collapsed state across in-page navigation.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js](./efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Starts YouTube live-chat panels collapsed by default and attempts to preserve the collapsed state across in-page navigation.

Open a YouTube page with live chat. The script monitors YouTube page data for chat visibility and keeps the chat collapsed. No dedicated keyboard shortcut is documented.

## Key features

- Collapsed-by-default chat
- page-data monitoring
- state reconciliation during SPA navigation.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Canli_Sohbeti_Varsayilan_Olarak_Gizle/efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Canli_Sohbeti_Varsayilan_Olarak_Gizle)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Canli_Sohbeti_Varsayilan_Olarak_Gizle/efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js)

---

*This document describes efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js specifically. The source file is authoritative for actual behavior and permissions.*
