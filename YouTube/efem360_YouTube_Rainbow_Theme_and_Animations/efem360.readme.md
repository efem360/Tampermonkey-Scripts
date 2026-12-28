<div align="center">

# ✦ efem360 YouTube Rainbow Theme and Animations

### Animated Rainbow Styling for Player Controls and Interface Elements

**A CSS-focused userscript that adds animated rainbow gradients and interaction effects to selected YouTube player controls, buttons, icons and thumbnails.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

efem360 YouTube Rainbow Theme and Animations applies a colorful visual treatment to selected parts of the YouTube interface.

The stylesheet targets player controls, buttons, icons, thumbnails and Like-related areas. It uses animated gradients and transitions to create a rainbow-style appearance.

The script is a visual customization. It does not change video playback, account actions, recommendations or YouTube data.

<a id="guide-features"></a>

## Main Features

- Adds animated rainbow color transitions to supported player controls.
- Applies rainbow styling to selected buttons and icons.
- Adds thumbnail enlargement effects.
- Adds Like-area visual animations.
- Uses CSS custom properties for transition timing.
- Applies styling at document start.
- Includes reduced-motion handling in the integrated project implementation.
- Does not require an external API or persistent settings.

## Visual Areas

The source stylesheet defines rules for selected YouTube interface areas, including:

- Player progress and control-bar elements.
- Player buttons and icons.
- Video thumbnails.
- Like-related controls and interaction areas.
- Selected page-level interface elements.

The exact set of affected elements depends on the selectors in the current source file.

## Animation and Motion

The stylesheet defines a configurable transition duration and easing function through CSS custom properties.

The integrated implementation also includes a `prefers-reduced-motion` rule so users who request reduced motion at the operating-system/browser level are not forced to experience the same animation behavior.

The appearance depends on browser CSS support and YouTube's current player markup.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts at `document-start`.
2. It defines CSS rules for the targeted YouTube selectors.
3. It injects the stylesheet into the page.
4. The browser applies the visual rules to matching elements.
5. CSS transitions and animations run according to the configured properties and user motion preference.

The script does not need to read video data or call an external service to apply the visual styling.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Reload the page.

[Install / open the userscript source](./efem360-YouTube-Rainbow-Theme-and-Animations.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop web host patterns |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

## Privacy and Data Handling

- No account information is collected.
- No external service is contacted.
- No network request is initiated by the script.
- No user preferences are stored.
- The script injects CSS into the matching YouTube page.

## Compatibility

The userscript targets YouTube web pages and relies on the current player, button, icon and thumbnail DOM structures.

YouTube changes its CSS classes and renderer structures over time. A selector may stop matching after a site update.

<a id="guide-limits"></a>

## Limitations

1. **CSS selector dependency:** Visual effects depend on current YouTube classes and element structures.
2. **Visual-only behavior:** The script does not change playback, account state or recommendations.
3. **Performance:** Animated effects may increase rendering work on some devices.
4. **Motion preference:** Reduced-motion behavior depends on browser support for the media query and the implementation included in the active source.
5. **No settings panel:** The current standalone version does not expose per-effect controls.
6. **Responsive variation:** Effects may look different across player sizes and viewport widths.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No rainbow styling appears**

- Confirm that the userscript is enabled.
- Reload YouTube.
- Check whether the current page uses the targeted player and button elements.
- Inspect whether YouTube changed the selectors.

**Some controls are styled but others are not**

The stylesheet targets specific selectors. Different YouTube surfaces may use different renderers and classes.

**Animations affect performance**

Use the browser or operating-system reduced-motion preference where supported, or disable the userscript.

## Development and Maintenance

When updating this stylesheet:

- Keep visual selectors scoped to the intended YouTube elements.
- Preserve reduced-motion handling.
- Avoid global rules that remove focus outlines or impair keyboard accessibility.
- Recheck transitions and animations after YouTube player updates.
- Update this document when new visual areas or motion rules are added.

## Verification Status

This document reflects the current source metadata and styling approach. It does not claim live testing across every YouTube page, browser or device.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented rainbow theme and animation stylesheet for selected YouTube interface elements. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Gökkuşağı Teması ve Animasyonlar` |
| Version | `1.0.0` |
| Matched URLs | `*://www.youtube.com/*`<br>`*://*.www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js` |

### Browser APIs and DOM Integration

APIs found in source: No additional API pattern found.

Example DOM selectors: No fixed DOM selector was found.

### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

No additional `@connect` permission is declared.

No `@require` dependency is declared.

### Manual Verification and Maintenance

1. Check initialization and the primary feature on a matching page.
2. If DOM observation is used, test dynamic content and SPA navigation.
3. If storage is used, verify persistence after reload.
4. Verify declared external permissions and dependencies.
5. Confirm excluded URLs do not run the script.
6. Re-check selectors and metadata after site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.
## Project Links

- [Userscript source](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
