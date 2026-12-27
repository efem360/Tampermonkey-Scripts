# YouTube Playback Speed Controls

**Adds playback-speed buttons to the YouTube player control bar in 0.5x increments up to 5.0x, displays the current speed and provides a reset to normal speed.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Hiz-Kontrol-Paneli.js](./efem360-YouTube-Hiz-Kontrol-Paneli.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Adds playback-speed buttons to the YouTube player control bar in 0.5x increments up to 5.0x, displays the current speed and provides a reset to normal speed.

Use the speed buttons in the video player's control bar. Buttons from 0.5x to 5.0x change playback speed; click the speed indicator to reset to 1.0x.

## Key features

- 0.5x increments
- 0.5x–5.0x range
- live speed indicator
- reset to 1.0x.

## Shortcuts and controls

**Keyboard shortcut:** No separate key combination; use the speed buttons in the player control bar.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hiz_Kontrol_Paneli/efem360-YouTube-Hiz-Kontrol-Paneli.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Hiz-Kontrol-Paneli.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Hiz-Kontrol-Paneli.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hiz_Kontrol_Paneli)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hiz_Kontrol_Paneli/efem360-YouTube-Hiz-Kontrol-Paneli.js)

---

*This document describes efem360-YouTube-Hiz-Kontrol-Paneli.js specifically. The source file is authoritative for actual behavior and permissions.*
