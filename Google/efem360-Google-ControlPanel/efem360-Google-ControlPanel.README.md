# Google Control Panel

**Centralizes Google searches with advanced operators, query filters, language/translation and currency utilities. Supports OSINT and detailed search workflows.**

| Item | Value |
|---|---|
| Userscript file | [efem360-Google-ControlPanel.js](./efem360-Google-ControlPanel.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Centralizes Google searches with advanced operators, query filters, language/translation and currency utilities. Supports OSINT and detailed search workflows.

Open the panel added to Google Search. Build a query and select filters or utilities before running the search. Persistent preferences use userscript storage; currency and translation utilities contact the external hosts listed in the script metadata.

## Key features

- Advanced Google operators
- site/URL/file-type/date filters
- language options
- translation and currency utilities
- persisted panel preferences.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-Google-ControlPanel.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./efem360-Google-ControlPanel.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js)

---

*This document describes efem360-Google-ControlPanel.js specifically. The source file is authoritative for actual behavior and permissions.*
