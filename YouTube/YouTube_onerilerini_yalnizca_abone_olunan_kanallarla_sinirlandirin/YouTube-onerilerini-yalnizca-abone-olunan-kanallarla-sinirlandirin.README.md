# Subscribed Channels Only Recommendations

**Restricts YouTube recommendations to subscribed channels and synchronizes subscription records by matching channel IDs, handles and legacy channel URL formats.**

| Item | Value |
|---|---|
| Userscript file | [YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Restricts YouTube recommendations to subscribed channels and synchronizes subscription records by matching channel IDs, handles and legacy channel URL formats.

Enable the script on YouTube. It stores subscription data in userscript storage and compares supported recommendation/feed items against those records. Initial matching and channel-data changes can affect filtering results.

## Key features

- Subscription database
- channel ID/handle matching
- recommendation filtering
- persistent userscript storage.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_onerilerini_yalnizca_abone_olunan_kanallarla_sinirlandirin/YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_onerilerini_yalnizca_abone_olunan_kanallarla_sinirlandirin)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_onerilerini_yalnizca_abone_olunan_kanallarla_sinirlandirin/YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)

---

*This document describes YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js specifically. The source file is authoritative for actual behavior and permissions.*
