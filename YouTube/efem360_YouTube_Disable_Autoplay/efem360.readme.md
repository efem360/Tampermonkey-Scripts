<div align="center">

# ✦ efem360 YouTube Disable Autoplay

**A userscript that attempts to prevent autoplay in playlists, channel trailers, home-page previews and Shorts.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360.readme.tr.md)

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
  - [Supported Contexts](#chapter-implementation-1)
  - [How It Works](#chapter-implementation-2)
  - [Metadata and Runtime](#chapter-implementation-3)
  - [Source-Level Technical Reference](#chapter-implementation-4)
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

YouTube can start playback automatically in several contexts, including playlist progression, channel trailers, home-page previews and Shorts.

efem360 YouTube Disable Autoplay monitors supported player and preview elements and attempts to prevent those items from starting without an explicit user action.

The script is not a universal browser-level autoplay blocker. Its behavior is limited to the YouTube page elements and playback paths covered by its source code.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Targets playlist autoplay behavior.
- Targets channel trailer playback.
- Targets home-page video previews.
- Targets Shorts autoplay behavior.
- Detects dynamically inserted page elements.
- Uses asynchronous selector handling and a MutationObserver to process new elements.
- Runs on the standard desktop YouTube host.
- Requires no settings panel or external service.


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
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js). The **Raw** button there opens the same installation file. The Greasy Fork installation uses the release channel. The GitHub `greasyfork-stable` branch contains publication sources; the development branch is not the update channel. The manager handles updates according to its installation source.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Try a supported preview and a playlist transition, then start playback manually.
2. **Expected result.** Compare the automatic behavior and confirm that manual playback is still available.


---

The playlist control starts in the off state; click its toggle to allow auto-advance. The Shorts handler disables looping on the discovered video, not all Shorts autoplay or advancement. The home preview handler removes the discovered preview element, and the channel trailer handler pauses the first play event it catches. YouTube layout updates can affect coverage.

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Supported Contexts

The current userscript description identifies these scenarios:

- Playlist videos.
- Channel trailer videos.
- Home-page previews.
- Shorts videos.

Other video playback contexts may not be covered by the current implementation.

<a id="chapter-implementation-2"></a>

### How It Works

The script starts after YouTube's document-idle stage and establishes an observer for matching elements.

When relevant elements are added to the page, the observer checks them against the configured selectors and invokes the corresponding handling logic.

This approach is necessary because YouTube frequently replaces or appends page elements while scrolling and navigating without a full page reload.

The script attempts to prevent supported autoplay paths. It does not remove the video element or disable the browser's media engine.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.1` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-4"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Otomatik Oynatmayı Kapat` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Disable_Autoplay` |
| Update URL | Not declared; installation source manages updates |
| Download URL | Not declared; installation source manages updates |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `#playlist-actions #end-actions #flexible-item-buttons`, `ytd-channel-video-player-renderer`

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
- No playback history or preferences are stored.
- The script observes and handles YouTube page elements locally in the browser.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata targets `www.youtube.com`. The script relies on YouTube's current player, preview, playlist and Shorts DOM structures.

Because YouTube uses a dynamic single-page application, the relevant elements can be replaced after initial page load. The observer is intended to process such changes.

<a id="chapter-limits-2"></a>

### Limitations

1. **Scenario-specific:** Only autoplay paths covered by the source are handled.
2. **Website changes:** YouTube can change player attributes, preview renderers and Shorts behavior.
3. **Not a global blocker:** Other websites and unrelated media elements are outside the script's scope.
4. **User-initiated playback:** The script is intended to prevent automatic starts, not to disable normal playback after a user action.
5. **No configuration panel:** The current version does not expose per-context enable/disable settings.
6. **No guarantee of complete coverage:** New YouTube autoplay paths may not be recognized.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**A preview still starts automatically**

- Confirm that the script is enabled.
- Reload YouTube.
- Check whether the preview uses a renderer or element not covered by the current selectors.

**Playlist videos still advance**

The script may not cover every playlist/player state. Check whether YouTube changed its playlist autoplay control or player initialization behavior.

**Shorts still advance or play**

YouTube may have changed the Shorts renderer or playback lifecycle. Recheck the current source selectors and observer behavior.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Try a supported preview and a playlist transition, then start playback manually. Compare the automatic behavior and confirm that manual playback is still available. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The current publication candidate passed a JavaScript syntax check; fresh live-site or manager acceptance was not performed.

<a id="chapter-verification-1"></a>

### Verification Status

This document describes the current source metadata and declared scope. It does not claim that every autoplay scenario or YouTube page type has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the supported autoplay scenarios explicit.
- Verify each scenario separately rather than assuming one player selector covers all of them.
- Recheck asynchronous element discovery after YouTube DOM changes.
- Avoid changing normal user-initiated playback unless explicitly intended.
- Update this document when new autoplay contexts are added or removed.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Async classic-script bootstrap, independent delayed element discovery and non-destructive playlist control insertion; release metadata updated. |
| 1.0.0 | Initial documented version for supported playlist, trailer, home-preview and Shorts autoplay paths. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Licensed GPL-3.0-only; see the repository license and metadata.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
