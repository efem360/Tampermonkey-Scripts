# LinkedIn External Viewer

**Helps view public LinkedIn profiles without signing in, only within access windows and conditions permitted by LinkedIn. Handles auth-wall and redirect behavior; access is not guaranteed.**

| Item | Value |
|---|---|
| Userscript file | [Linkedin-Externa-Viewer.js](./Linkedin-Externa-Viewer.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Helps view public LinkedIn profiles without signing in, only within access windows and conditions permitted by LinkedIn. Handles auth-wall and redirect behavior; access is not guaranteed.

Open a public LinkedIn profile URL. The script attempts the supported public-viewing flow. Results can vary with LinkedIn access limits, rate limits and regional behavior; it does not provide continuous or unrestricted access.

## Key features

- Support public-profile flow
- handle auth-wall redirects
- block selected Google Identity/sign-in components
- behavior remains subject to access conditions.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Linkedin-Externa-Viewer.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Linkedin-Externa-Viewer.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/Linkedin-Externa-Viewer)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js)

---

*This document describes Linkedin-Externa-Viewer.js specifically. The source file is authoritative for actual behavior and permissions.*
