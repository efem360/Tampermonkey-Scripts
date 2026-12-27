# Comment Column and Interface Cleanup

**Places comments in the column between the video and recommendations and hides selected promotions, card teasers, community posts and recommendation elements.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js](./efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Places comments in the column between the video and recommendations and hides selected promotions, card teasers, community posts and recommendation elements.

Applied automatically on YouTube watch pages. Comment width, side-column width and spacing are defined with CSS variables. The layout is intended for wide screens; no dedicated shortcut is documented.

## Key features

- Comment column
- configurable CSS dimensions
- promotion/card/community cleanup
- recommendation layout.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Yorum_Sutunu_ve_Temizlik_Duzeni/efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Yorum_Sutunu_ve_Temizlik_Duzeni)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Yorum_Sutunu_ve_Temizlik_Duzeni/efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js)

---

*This document describes efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js specifically. The source file is authoritative for actual behavior and permissions.*
