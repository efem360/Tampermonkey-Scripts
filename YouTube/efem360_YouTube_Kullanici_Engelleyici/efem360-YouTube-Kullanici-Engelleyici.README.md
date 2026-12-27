# YouTube User Blocker

**Hides videos and comments from blacklisted channels and provides whitelist and Shorts-hiding options.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Kullanici-Engelleyici.js](./efem360-YouTube-Kullanici-Engelleyici.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Hides videos and comments from blacklisted channels and provides whitelist and Shorts-hiding options.

Use the script's menu/settings interface on YouTube to manage channel records. Block and whitelist data is stored in userscript storage. Embedded-player and live-chat URLs are excluded by the metadata.

## Key features

- Blacklist
- whitelist
- hide videos and comments
- Shorts filter
- persistent settings.

## Shortcuts and controls

**Keyboard shortcut:** Use the userscript menu command; no additional key combination is documented.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Kullanici_Engelleyici/efem360-YouTube-Kullanici-Engelleyici.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Kullanici-Engelleyici.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Kullanici-Engelleyici.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Kullanici_Engelleyici)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Kullanici_Engelleyici/efem360-YouTube-Kullanici-Engelleyici.js)

---

*This document describes efem360-YouTube-Kullanici-Engelleyici.js specifically. The source file is authoritative for actual behavior and permissions.*
