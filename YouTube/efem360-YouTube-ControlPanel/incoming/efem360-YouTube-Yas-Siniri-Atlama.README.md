# YouTube Age-Restriction Bypass Module

**Attempts alternate playback paths for some videos requiring age verification or sign-in. Targets YouTube, YouTube Music and embedded-player URLs; success is not guaranteed.**

| Item | Value |
|---|---|
| Userscript file | [efem360-YouTube-Yas-Siniri-Atlama.js](./efem360-YouTube-Yas-Siniri-Atlama.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Attempts alternate playback paths for some videos requiring age verification or sign-in. Targets YouTube, YouTube Music and embedded-player URLs; success is not guaranteed.

Runs at page start and attempts alternate playback/request flows where supported. External proxy endpoints and YouTube access policies affect results. It must not be assumed to bypass authentication or age checks in every case.

## Key features

- Detect age/sign-in restriction states
- alternate request/playback flows
- YouTube Music and embed coverage
- proxy dependency.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Yas-Siniri-Atlama.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./efem360-YouTube-Yas-Siniri-Atlama.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.

**Placement note:** This file is kept in `incoming` as an integration/standalone userscript source. Do not install a second copy if the same feature is enabled inside Master Hub.

## Links

- [Source code](./efem360-YouTube-Yas-Siniri-Atlama.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Yas-Siniri-Atlama.js)

---

*This document describes efem360-YouTube-Yas-Siniri-Atlama.js specifically. The source file is authoritative for actual behavior and permissions.*
