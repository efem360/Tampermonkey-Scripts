# Google Images Quick Viewer

**Adds quick-view buttons to Google Images results. Press F1 to scan results; the camera button opens the original image in a new tab.**

| Item | Value |
|---|---|
| Userscript file | [Google-Images-Quick-View-Button.js](./Google-Images-Quick-View-Button.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Adds quick-view buttons to Google Images results. Press F1 to scan results; the camera button opens the original image in a new tab.

Open Google Images and press F1. The script adds buttons to recognized image results. Click a camera button to open the image in a separate tab. Newly loaded results are monitored too.

## Key features

- F1 scan
- per-result image button
- open original image in a new tab
- monitor dynamic results.

## Shortcuts and controls

**F1:** Scan image results and add quick-view buttons.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Google-Images-Quick-View-Button.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Google-Images-Quick-View-Button.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Google-Images-Quick-View-Button)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js)

---

*This document describes Google-Images-Quick-View-Button.js specifically. The source file is authoritative for actual behavior and permissions.*
