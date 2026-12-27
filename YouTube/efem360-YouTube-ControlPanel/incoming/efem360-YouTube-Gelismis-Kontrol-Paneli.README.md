# Advanced YouTube Control Panel Module

**A feature-rich module combining comment sorting/filtering, a popup comments view and advanced player/interface tools. It includes third-party components derived from the Nova/YouTube extension codebase.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Gelismis-Kontrol-Paneli.js](./efem360-YouTube-Gelismis-Kontrol-Paneli.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

A feature-rich module combining comment sorting/filtering, a popup comments view and advanced player/interface tools. It includes third-party components derived from the Nova/YouTube extension codebase.

This file is kept under ControlPanel/incoming as an integration source. It has its own userscript metadata; standalone use must account for compatibility and third-party source conditions. Do not run a separate copy if the same feature is enabled inside Master Hub.

## Key features

- Comment sorting/filtering
- popup comments UI
- player and page controls
- compatibility checks for multiple userscript-manager APIs.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Gelismis-Kontrol-Paneli.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Gelismis-Kontrol-Paneli.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.

**Placement note:** This file is kept in `incoming` as an integration/standalone userscript source. Do not install a second copy if the same feature is enabled inside Master Hub.

## Links

- [Source code](./efem360-YouTube-Gelismis-Kontrol-Paneli.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Gelismis-Kontrol-Paneli.js)

---

*This document describes efem360-YouTube-Gelismis-Kontrol-Paneli.js specifically. The source file is authoritative for actual behavior and permissions.*
