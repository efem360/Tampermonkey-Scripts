# YouTube Dislike Counts

**Displays estimated dislike counts on YouTube video and Shorts pages using the Return YouTube Dislike service.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Begenmeme-Sayilarini-Goster.js](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Displays estimated dislike counts on YouTube video and Shorts pages using the Return YouTube Dislike service.

The dislike count loads automatically on video or Shorts pages. It depends on the Return YouTube Dislike API; no count may appear when data is unavailable or a network request fails.

## Key features

- Return YouTube Dislike API
- video/Shorts support
- compact/standard display
- reload on navigation.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Begenmeme_Sayilarini_Goster/efem360-YouTube-Begenmeme-Sayilarini-Goster.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Begenmeme_Sayilarini_Goster)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Begenmeme_Sayilarini_Goster/efem360-YouTube-Begenmeme-Sayilarini-Goster.js)

---

*This document describes efem360-YouTube-Begenmeme-Sayilarini-Goster.js specifically. The source file is authoritative for actual behavior and permissions.*
