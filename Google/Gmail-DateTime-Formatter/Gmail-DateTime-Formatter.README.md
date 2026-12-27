# Gmail DateTime Formatter

**Standardizes Gmail dates and times as DD.MM.YY HH:MM, recognizes localized month names, and handles dynamically loaded message rows.**

| Item | Value |
|---|---|
| Userscript file | [Gmail-DateTime-Formatter.js](./Gmail-DateTime-Formatter.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Standardizes Gmail dates and times as DD.MM.YY HH:MM, recognizes localized month names, and handles dynamically loaded message rows.

Date and time values are reformatted automatically in Gmail. No user setting or keyboard shortcut is required. The script runs only on Gmail pages.

## Key features

- Automatic date/time formatting
- multilingual month recognition
- dynamic-content handling
- no extra userscript grants required.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Gmail-DateTime-Formatter.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Gmail-DateTime-Formatter.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Gmail-DateTime-Formatter)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js)

---

*This document describes Gmail-DateTime-Formatter.js specifically. The source file is authoritative for actual behavior and permissions.*
