# Dislike Counter Module

**Displays Return YouTube Dislike data on YouTube videos and Shorts, and manages vote-state transitions and visual presentation.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Begenmeme-Sayaci.js](./efem360-YouTube-Begenmeme-Sayaci.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Displays Return YouTube Dislike data on YouTube videos and Shorts, and manages vote-state transitions and visual presentation.

A dislike count is displayed on video or Shorts pages. Data comes from Return YouTube Dislike; it may be unavailable when the service or network does not respond. The count is service-provided/estimated data.

## Key features

- Return YouTube Dislike API
- video and Shorts support
- vote-state management
- visual/theme adaptation.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Begenmeme-Sayaci.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Begenmeme-Sayaci.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.

**Placement note:** This file is kept in `incoming` as an integration/standalone userscript source. Do not install a second copy if the same feature is enabled inside Master Hub.

## Links

- [Source code](./efem360-YouTube-Begenmeme-Sayaci.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Begenmeme-Sayaci.js)

---

*This document describes efem360-YouTube-Begenmeme-Sayaci.js specifically. The source file is authoritative for actual behavior and permissions.*
