<div align="center">

# ✦ efem360 YouTube Picture-in-Picture Control

**A small userscript that disables Picture-in-Picture on YouTube video elements and hides the corresponding player control.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Picture-in-Picture-Control.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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

Picture-in-Picture (PiP) allows a video to be displayed in a separate floating browser window. Some users prefer to keep playback inside the YouTube page and avoid accidentally opening a separate PiP window.

efem360 YouTube Picture-in-Picture Control disables PiP on video elements found on the page and hides YouTube's PiP player button.

The script does not disable normal video playback or change playback quality.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Sets `disablePictureInPicture` on existing video elements.
- Adds the `disablepictureinpicture` attribute.
- Processes video elements inserted after initial page load.
- Uses a MutationObserver to inspect newly added elements and descendants.
- Hides the YouTube player PiP button through CSS.
- Requires no configuration panel or persistent settings.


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
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Picture-in-Picture-Control.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a video, then navigate to another video within YouTube.
2. **Expected result.** The PiP button stays hidden and normal playback works on both.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### How It Works

1. The userscript runs after document idle.
2. It finds existing `video` elements and disables their PiP capability.
3. It observes the document for newly inserted elements.
4. When a new element is added, it checks the element itself and any nested video elements.
5. It injects a CSS rule that hides `.ytp-pip-button`.

The implementation uses the browser's video-element PiP property and attribute, alongside YouTube's player-button styling.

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
| Script name | `efem360 YouTube Resim İçinde Resim Kontrolü` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Picture_in_Picture_Control` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `video`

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
- No user preference is stored.
- The script changes video-element properties and player-button visibility locally.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script matches `www.youtube.com`. It relies on browser support for the HTML video element's Picture-in-Picture controls and YouTube's current player button class.

Other websites and native browser PiP controls outside the matching YouTube page are not targeted.

<a id="chapter-limits-2"></a>

### Limitations

1. **Browser support:** PiP behavior depends on browser implementation.
2. **YouTube selector dependency:** YouTube may rename or replace the player PiP button.
3. **Dynamic content:** Newly inserted video elements must be processed by the observer.
4. **Page scope:** The script targets YouTube's video elements, not all browser media.
5. **No settings:** The current version does not provide an on/off control within the page.
6. **Native browser behavior:** The script cannot guarantee control over every browser-level PiP entry point.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The PiP button is still visible**

- Confirm that the userscript is enabled.
- Reload the YouTube page.
- Check whether YouTube changed the `.ytp-pip-button` class.

**A video still enters PiP**

- Confirm that the video element has been processed.
- Check whether another extension modifies the video element's PiP properties.
- Review browser-specific PiP behavior.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a video, then navigate to another video within YouTube. The PiP button stays hidden and normal playback works on both. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and implementation. It does not claim live testing across every browser or operating system.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the video property and attribute handling aligned.
- Ensure newly inserted video elements are processed.
- Recheck the YouTube PiP button selector after player updates.
- Avoid changing normal playback behavior.
- Update this document if the browser API or supported host scope changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with video-element PiP disabling, dynamic element observation and player-button hiding. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Picture-in-Picture-Control.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Picture-in-Picture-Control.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
