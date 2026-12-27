# YouTube Wallpaper Creator

**Uses a locally selected JPG/PNG/WebP image as the YouTube background. It does not upload the image to a remote server; it stores it in userscript storage.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Duvarkagidi-Olustur.js](./efem360-YouTube-Duvarkagidi-Olustur.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Uses a locally selected JPG/PNG/WebP image as the YouTube background. It does not upload the image to a remote server; it stores it in userscript storage.

Use the wallpaper-selection command in the Tampermonkey menu. The script processes the image in the browser, enforces its size limit and stores it in userscript storage. Use the same menu commands to replace or clear the saved image.

## Key features

- Local image selection
- JPEG/PNG/WebP
- in-browser processing
- 1.9 MB limit
- no remote upload.

## Shortcuts and controls

**Keyboard shortcut:** Use the userscript menu command; no additional key combination is documented.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Duvarkagidi_Olustur/efem360-YouTube-Duvarkagidi-Olustur.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Duvarkagidi-Olustur.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-YouTube-Duvarkagidi-Olustur.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Duvarkagidi_Olustur)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Duvarkagidi_Olustur/efem360-YouTube-Duvarkagidi-Olustur.js)

---

*This document describes efem360-YouTube-Duvarkagidi-Olustur.js specifically. The source file is authoritative for actual behavior and permissions.*
