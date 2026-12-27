# Subscribed Channel Checker

**Tracks subscribed channels by channel ID and highlights matching channel links in green across YouTube. Includes Gist-based synchronization and a status interface.**

| Item | Value |
|---|---|
| Userscript file | [Youtube-Abone-Kontrolu-yap.js](./Youtube-Abone-Kontrolu-yap.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Tracks subscribed channels by channel ID and highlights matching channel links in green across YouTube. Includes Gist-based synchronization and a status interface.

Run the script on YouTube. It reads subscription records from userscript storage and can synchronize through the configured Gist integration. Use its status/action interface and Tampermonkey menu commands.

## Key features

- Channel-ID tracking
- green link highlighting
- record synchronization
- status panel
- GM storage and Gist access.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Abone_Kontrolu_yap/Youtube-Abone-Kontrolu-yap.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Youtube-Abone-Kontrolu-yap.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Youtube-Abone-Kontrolu-yap.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Youtube_Abone_Kontrolu_yap)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Abone_Kontrolu_yap/Youtube-Abone-Kontrolu-yap.js)

---

*This document describes Youtube-Abone-Kontrolu-yap.js specifically. The source file is authoritative for actual behavior and permissions.*
