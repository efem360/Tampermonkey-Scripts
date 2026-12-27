# YouTube Control Center • Master Hub 2.2.0

**An earlier Master Hub release that combines YouTube enhancements in one panel, including automatic likes, blacklist, Shorts, masthead, dislike counts, Premium-style logo and comment layout modules.**

| Item | Value |
|---|---|
| Userscript file | [Master-Hub.js](./Master-Hub.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

An earlier Master Hub release that combines YouTube enhancements in one panel, including automatic likes, blacklist, Shorts, masthead, dislike counts, Premium-style logo and comment layout modules.

This file is the standalone 2.2.0 distribution. Manage it through the Tampermonkey menu or its panel on YouTube. It is not a replacement for the newer ControlPanel release; treat it as a historical/alternative version.

## Key features

- Central module toggles
- enable/disable modules
- stored preferences
- Return YouTube Dislike integration.

## Shortcuts and controls

**Ctrl+Alt+Y:** Opens the Master Hub panel.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Master-Hub/Master-Hub.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Master-Hub.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Master-Hub.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Master-Hub)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Master-Hub/Master-Hub.js)

---

*This document describes Master-Hub.js specifically. The source file is authoritative for actual behavior and permissions.*
