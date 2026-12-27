# YouTube Music Control Center 7.0

**Provides a floating YouTube Music control panel, themes, anti-auto-pause, ad skipping, a five-band equalizer, single-track repeat and local audio caching.**

| Item | Value |
|---|---|
| Userscript file | [Youtube-Music-Control-paneli.js](./Youtube-Music-Control-paneli.js) |
| Developer | Kemal Kalender (efem360) |
| Version | The source file's `@version` field |
| Platform | The source file's `@match` patterns |
| Userscript manager | Tampermonkey or a compatible manager supporting the declared GM APIs |

## Purpose and behavior

Provides a floating YouTube Music control panel, themes, anti-auto-pause, ad skipping, a five-band equalizer, single-track repeat and local audio caching.

Open the panel on music.youtube.com and configure features, themes and equalizer settings. Panel position and preferences are stored by the script. Audio caching and Opus behavior depend on browser support.

## Key features

- Floating panel
- theme and custom background/accent
- five-band EQ/preamp
- single-track repeat
- auto-pause control
- cache and Opus options.

## Shortcuts and controls

**Keyboard shortcut:** No dedicated user key combination is documented; the script runs automatically or uses page/menu controls.



## Installation and updates

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. [Open and install the userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Music_Control_paneli/Youtube-Music-Control-paneli.js).
3. Confirm that it runs only on the domains declared in its metadata.
4. Use the userscript manager's update mechanism to receive future updates; do not edit the installed copy directly.

## Permissions, data and external services

The exact `@grant`, `@connect`, `@require` and related permissions are defined in the [userscript header](./Youtube-Music-Control-paneli.js). Read that metadata as the source of truth; this document does not expand its permission scope. Stored preferences and external services are described in the behavior section above.

## Compatibility and limitations

- Changes to the target site's interface or internal APIs may require updates to selectors or request flows.
- Features that depend on external services require those services to remain reachable.
- Other userscripts modifying the same page elements may cause visual or functional conflicts.



## Links

- [Source code](./Youtube-Music-Control-paneli.js)
- [GitHub project folder](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Youtube_Music_Control_paneli)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw installation URL](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Music_Control_paneli/Youtube-Music-Control-paneli.js)

---

*This document describes Youtube-Music-Control-paneli.js specifically. The source file is authoritative for actual behavior and permissions.*
