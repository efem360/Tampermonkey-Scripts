<div align="center">

# ✦ efem360 YouTube Playback Speed Control Panel

**A userscript that adds playback-speed controls to the YouTube player bar in 0.5x increments.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Playback-Speed-Control-Panel.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [How It Works](#chapter-implementation-1)
  - [Metadata and Runtime](#chapter-implementation-2)
  - [Source-Level Technical Reference](#chapter-implementation-3)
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

YouTube's built-in speed menu provides a limited set of playback-rate choices. This userscript adds a compact speed control to the player bar, allowing the viewer to select rates from 0.5x through 5.0x.

The selected value is applied to the current HTML video element through its `playbackRate` property.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Adds a playback-speed control to the YouTube player bar.
- Offers ten speed values in 0.5x increments.
- Supports speeds from 0.5x to 5.0x.
- Starts with 1.0x as the default selected speed.
- Applies the selected rate to the current video element.
- Updates the visible control state when the speed changes.
- Observes player changes and avoids duplicate controls on the same video.
- Requires no external API or persistent storage.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Playback-Speed-Control-Panel.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Use the player’s speed controls to move up and down one step.
2. **Expected result.** Compare the displayed and actual playback rate, including near the maximum.

<a id="chapter-usage-1"></a>

### Available Speeds

| Value | Playback rate |
|---|---|
| 0.5x | Half speed |
| 1.0x | Normal speed |
| 1.5x | 1.5 times |
| 2.0x | Double speed |
| 2.5x | 2.5 times |
| 3.0x | 3 times |
| 3.5x | 3.5 times |
| 4.0x | 4 times |
| 4.5x | 4.5 times |
| 5.0x | 5 times |

The speed list is defined in the source. The default index points to 1.0x.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### How It Works

1. The userscript starts after document idle.
2. It locates the current video element.
3. It adds a speed control to the player interface.
4. When the viewer selects a speed, the script updates the selected index.
5. It assigns the corresponding value to `video.playbackRate`.
6. It updates the visible speed indicator.
7. A watched-video set helps prevent duplicate control initialization.

The script controls the browser's existing video element. It does not transcode or modify the media file.

<a id="chapter-implementation-2"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-3"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Hız Kontrol Paneli` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `setTimeout`

Example DOM selectors: `video`, `.ytp-right-controls`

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
- No network request is initiated.
- No playback preference is stored persistently.
- The script changes the playback-rate property of the current video element.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript targets `www.youtube.com` and depends on the current player-bar DOM structure and HTML video element.

Browser media implementations may impose practical limits on very high playback rates. A displayed speed option does not guarantee that every video/browser combination will play smoothly at that rate.

<a id="chapter-limits-2"></a>

### Limitations

1. **Player dependency:** YouTube can change the player bar or control insertion points.
2. **Browser limits:** High playback rates may be constrained by the browser or media pipeline.
3. **Video replacement:** A new video element may require the control to be initialized again.
4. **No persistent speed:** The current implementation does not document a saved speed preference.
5. **No external engine:** The script uses the browser's native video playback-rate property.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The speed control is missing**

- Confirm that the userscript is enabled.
- Reload the YouTube watch page.
- Check whether the current player has loaded a video element.
- Inspect whether YouTube changed the player-bar structure.

**The speed value changes but playback does not**

The browser or media pipeline may not support the selected rate for the current playback state. Try a lower rate.

**The control appears more than once**

The source includes duplicate-initialization protection. If YouTube changes how it replaces the player, the video-binding logic may need adjustment.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Use the player’s speed controls to move up and down one step. Compare the displayed and actual playback rate, including near the maximum. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and speed configuration. It does not claim live playback testing at every speed across all browsers.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the speed array and documentation synchronized.
- Preserve 1.0x as the default unless the intended behavior changes.
- Ensure the selected rate is applied to the current video element.
- Recheck player-bar insertion after YouTube UI updates.
- Avoid claiming that the browser guarantees smooth playback at 5.0x.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with ten player-bar speed choices from 0.5x to 5.0x. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Playback-Speed-Control-Panel.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Playback-Speed-Control-Panel.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
