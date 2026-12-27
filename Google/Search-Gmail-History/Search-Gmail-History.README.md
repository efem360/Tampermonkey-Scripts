# Gmail History Search

**Adds a search control beside recognized email addresses in Gmail and Google Contacts. Searches all, received, or sent conversations using Gmail queries.**

| Item | Value |
|---|---|
| Userscript file | [Search-Gmail-History.js](./Search-Gmail-History.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Adds a search control beside recognized email addresses in Gmail and Google Contacts. Searches all, received, or sent conversations using Gmail queries.

Use the envelope icon beside an email address. Choose all conversations, received messages, or sent messages. Search can open in a new Gmail tab; the script also provides address-copy functionality.

## Key features

- Search icon beside addresses
- received/sent/all filters
- Gmail search in a new tab
- copy email address.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Search-Gmail-History/Search-Gmail-History.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Search-Gmail-History.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Search-Gmail-History.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Search-Gmail-History)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Search-Gmail-History/Search-Gmail-History.js)

---

*This document describes Search-Gmail-History.js specifically. The source file is authoritative for actual behavior and permissions.*
