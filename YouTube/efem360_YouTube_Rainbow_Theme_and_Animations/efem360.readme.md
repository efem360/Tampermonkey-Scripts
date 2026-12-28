<div align="center">

# ✦ efem360 YouTube Rainbow Theme and Animations

**A CSS-focused userscript that adds animated rainbow gradients and interaction effects to selected YouTube player controls, buttons, icons and thumbnails.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

**Kemal Kalender · efem360**

</div>

---

## 📖 Table of contents

- [1. About the project](#guide-project)
- [2. Features](#guide-features)
- [3. Supported pages and requirements](#guide-requirements)
- [4. Installation and updates](#guide-installation)
- [5. Usage and configuration](#guide-usage)
- [6. Architecture and source reference](#guide-implementation)
  - [Visual Areas](#chapter-implementation-1)
  - [Animation and Motion](#chapter-implementation-2)
  - [How It Works](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Source-Level Technical Reference](#chapter-implementation-5)
- [7. Permissions, data and privacy](#guide-privacy)
- [8. Compatibility and limitations](#guide-limits)
- [9. Troubleshooting](#guide-troubleshooting)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
- [12. License and project links](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

efem360 YouTube Rainbow Theme and Animations applies a colorful visual treatment to selected parts of the YouTube interface.

The stylesheet targets player controls, buttons, icons, thumbnails and Like-related areas. It uses animated gradients and transitions to create a rainbow-style appearance.

The script is a visual customization. It does not change video playback, account actions, recommendations or YouTube data.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Adds animated rainbow color transitions to supported player controls.
- Applies rainbow styling to selected buttons and icons.
- Adds thumbnail enlargement effects.
- Adds Like-area visual animations.
- Uses CSS custom properties for transition timing.
- Applies styling at document start.
- Includes reduced-motion handling in the integrated project implementation.
- Does not require an external API or persistent settings.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://www.youtube.com/*`, `*://*.www.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Rainbow-Theme-and-Animations.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Inspect player colors and animations with the reduced-motion preference on and off.
2. **Expected result.** Check which visual effects respond to the preference.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Visual Areas

The source stylesheet defines rules for selected YouTube interface areas, including:

- Player progress and control-bar elements.
- Player buttons and icons.
- Video thumbnails.
- Like-related controls and interaction areas.
- Selected page-level interface elements.

The exact set of affected elements depends on the selectors in the current source file.

<a id="chapter-implementation-2"></a>

### Animation and Motion

The stylesheet defines a configurable transition duration and easing function through CSS custom properties.

The integrated implementation also includes a `prefers-reduced-motion` rule so users who request reduced motion at the operating-system/browser level are not forced to experience the same animation behavior.

The appearance depends on browser CSS support and YouTube's current player markup.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript starts at `document-start`.
2. It defines CSS rules for the targeted YouTube selectors.
3. It injects the stylesheet into the page.
4. The browser applies the visual rules to matching elements.
5. CSS transitions and animations run according to the configured properties and user motion preference.

The script does not need to read video data or call an external service to apply the visual styling.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop web host patterns |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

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

#### Browser APIs and DOM Integration

APIs found in source: No additional API pattern found.

Example DOM selectors: No fixed DOM selector was found.

#### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

No additional `@connect` permission is declared.

No `@require` dependency is declared.

#### Manual Verification and Maintenance

1. Check initialization and the primary feature on a matching page.
2. If DOM observation is used, test dynamic content and SPA navigation.
3. If storage is used, verify persistence after reload.
4. Verify declared external permissions and dependencies.
5. Confirm excluded URLs do not run the script.
6. Re-check selectors and metadata after site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | not declared |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Privacy and Data Handling

- No account information is collected.
- No external service is contacted.
- No network request is initiated by the script.
- No user preferences are stored.
- The script injects CSS into the matching YouTube page.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript targets YouTube web pages and relies on the current player, button, icon and thumbnail DOM structures.

YouTube changes its CSS classes and renderer structures over time. A selector may stop matching after a site update.

<a id="chapter-limits-2"></a>

### Limitations

1. **CSS selector dependency:** Visual effects depend on current YouTube classes and element structures.
2. **Visual-only behavior:** The script does not change playback, account state or recommendations.
3. **Performance:** Animated effects may increase rendering work on some devices.
4. **Motion preference:** Reduced-motion behavior depends on browser support for the media query and the implementation included in the active source.
5. **No settings panel:** The current standalone version does not expose per-effect controls.
6. **Responsive variation:** Effects may look different across player sizes and viewport widths.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**No rainbow styling appears**

- Confirm that the userscript is enabled.
- Reload YouTube.
- Check whether the current page uses the targeted player and button elements.
- Inspect whether YouTube changed the selectors.

**Some controls are styled but others are not**

The stylesheet targets specific selectors. Different YouTube surfaces may use different renderers and classes.

**Animations affect performance**

Use the browser or operating-system reduced-motion preference where supported, or disable the userscript.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Inspect player colors and animations with the reduced-motion preference on and off. Check which visual effects respond to the preference. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and styling approach. It does not claim live testing across every YouTube page, browser or device.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this stylesheet:

- Keep visual selectors scoped to the intended YouTube elements.
- Preserve reduced-motion handling.
- Avoid global rules that remove focus outlines or impair keyboard accessibility.
- Recheck transitions and animations after YouTube player updates.
- Update this document when new visual areas or motion rules are added.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented rainbow theme and animation stylesheet for selected YouTube interface elements. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Rainbow-Theme-and-Animations.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
