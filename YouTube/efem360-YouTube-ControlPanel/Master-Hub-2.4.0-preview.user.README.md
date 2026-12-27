# Master Hub 2.4.0 Preview

**Development preview of Master Hub. Brings YouTube and YouTube Music features into a compact, searchable panel with module search, active-only filtering and per-module controls.**

| Item | Value |
|---|---|
| Userscript file | [Master-Hub-2.4.0-preview.user.js](./Master-Hub-2.4.0-preview.user.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Development preview of Master Hub. Brings YouTube and YouTube Music features into a compact, searchable panel with module search, active-only filtering and per-module controls.

This is a preview and does not replace the stable release. Open the panel with Ctrl+Alt+Y. Install it as a separate userscript for testing and do not enable it alongside the stable Master-Hub.user.js.

## Key features

- Compact panel
- module search
- active-module filter
- module counts
- module information/settings
- intended retention of prior module and settings keys.

## Shortcuts and controls

**Ctrl+Alt+Y:** Opens the Master Hub panel.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub-2.4.0-preview.user.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Master-Hub-2.4.0-preview.user.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.

**Preview notice:** This is a development preview, not a stable replacement. Keep it separate for testing.

## Links

- [Source code](./Master-Hub-2.4.0-preview.user.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub-2.4.0-preview.user.js)

---

*This document describes Master-Hub-2.4.0-preview.user.js specifically. The source file is authoritative for actual behavior and permissions.*
