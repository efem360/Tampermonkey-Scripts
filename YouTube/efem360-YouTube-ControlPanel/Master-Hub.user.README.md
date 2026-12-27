# Master Hub 2.3.3 Stable

**Stable Master Hub release for managing selected YouTube, YouTube Music and Studio enhancements from one panel. Enables and disables built-in tools and integrated modules.**

| Item | Value |
|---|---|
| Userscript file | [Master-Hub.user.js](./Master-Hub.user.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Stable Master Hub release for managing selected YouTube, YouTube Music and Studio enhancements from one panel. Enables and disables built-in tools and integrated modules.

Open the panel with Ctrl+Alt+Y or use its Tampermonkey menu command. Toggle modules in the panel. If a module is also installed as a standalone userscript, disable one copy to avoid duplicate execution.

## Key features

- Central module panel
- module search/toggles
- persisted settings
- YouTube and YouTube Music modules
- Return YouTube Dislike and Gist integration permissions.

## Shortcuts and controls

**Ctrl+Alt+Y:** Opens the Master Hub panel.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub.user.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Master-Hub.user.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Master-Hub.user.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub.user.js)

---

*This document describes Master-Hub.user.js specifically. The source file is authoritative for actual behavior and permissions.*
