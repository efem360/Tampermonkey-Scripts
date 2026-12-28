<div align="center">

# ✦ efem360 YouTube Smart Auto Like

**A userscript that can submit a real YouTube Like action when the current video reaches the user's configured watched-percentage threshold.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Smart-Auto-Like.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Source copy](https://img.shields.io/badge/Status-Source%20copy-B45309?style=for-the-badge)](#guide-project)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Threshold Behavior](#chapter-implementation-1)
  - [Important: This Performs a Real Like](#chapter-implementation-2)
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

Liking a video after watching a chosen portion of it normally requires the viewer to monitor playback and click the Like button manually.

efem360 YouTube Smart Auto Like monitors the current watch page and attempts to click YouTube's Like control when the watched percentage reaches a configured threshold.

This action changes the user's YouTube account state. It is not merely a visual indicator. Review the threshold and disable the script if automatic Likes are not desired.

<a id="chapter-project-2"></a>

### Archived Source Copy

This directory preserves a separate incoming copy of the Smart Auto Like userscript inside the YouTube ControlPanel source collection. The standalone project folder remains the primary location for the independently maintained script. This copy is retained for source comparison and ControlPanel integration work.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Monitors the current YouTube watch page.
- Calculates the watched percentage from video playback time and duration.
- Uses a configurable threshold.
- Defaults to a 50% watched threshold in the current source.
- Displays the target percentage on the player bar.
- Tracks automatic Like statistics.
- Stores threshold, debug preference and statistics through userscript manager storage.
- Provides Tampermonkey menu commands for configuration.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/watch?v=*`, `https://m.youtube.com/watch?v=*` |
| Excluded pages | none declared |
| Startup phase | `document-end` |
| Requested grants | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

This directory contains a standalone source copy. If you test it alongside Master Hub, disable the overlapping module.

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Smart-Auto-Like.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Use a test video you are willing to like and compare playback before and after the threshold.
2. **Expected result.** The marker displays the target. Reaching it can submit a real like from your account.

<a id="chapter-usage-1"></a>

### Statistics and Stored Settings

The source uses userscript manager storage for:

- `likePercentage`: configured watch threshold.
- `debugMode`: diagnostic logging preference.
- `likedCount`: automatic Like count statistic.

The stored statistic is a script-maintained counter. It is not an official account report from YouTube and may not reflect Likes that were later removed or changed outside the script.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Threshold Behavior

The current default threshold is 50%.

When the current video's watched percentage reaches the configured value, the script attempts to activate YouTube's Like control.

The threshold is intended to be adjustable. A lower threshold causes the Like action to be attempted earlier; a higher threshold waits for a larger portion of the video to be watched.

<a id="chapter-implementation-2"></a>

### Important: This Performs a Real Like

When the threshold is reached, the script interacts with YouTube's actual Like control.

As a result:

- The video may be added to the account's liked videos.
- The action is associated with the signed-in YouTube account.
- The script may change account state without a separate confirmation for each video.
- Disabling the userscript prevents future automatic actions but does not undo Likes already submitted.

If automatic Likes are not wanted, disable the script or set the threshold/configuration so the action does not run.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript runs on a standard YouTube watch URL.
2. It reads the configured threshold and stored statistics.
3. It identifies the current video and player.
4. It monitors playback progress.
5. It calculates the watched percentage.
6. When the threshold is reached and the video has not already been processed by the current runtime, it attempts to click the Like control.
7. It updates the local statistic and the player-bar target indicator.

The exact interaction depends on YouTube's current player and Like-button DOM structure.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop and mobile watch URLs |
| Version | `1.0.0` |
| Execution timing | `document-end` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |
| External API | None declared |
| Persistent storage | Userscript manager storage |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Akıllı Otomatik Beğeni` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/watch?v=*`<br>`https://m.youtube.com/watch?v=*` |
| Excluded URLs | Not declared |
| Execution stage | `document-end` |
| Grants | `GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js` |

#### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Example DOM selectors found in the source: `video`, `button`, `#autoLikerMarker`, `.ytp-progress-bar`

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

#### Storage, Network, and Dependencies

Literal storage keys found in the source: `likePercentage`, `debugMode`, `likedCount`, `totalWatchTime`

No additional `@connect` permission is declared.
No `@require` dependency is declared in metadata.

#### Manual Verification and Maintenance

1. Enable the script on a matching page and inspect initialization.
2. Verify the primary feature against its target page element.
3. If DOM observation is used, check behavior after dynamic content and SPA navigation.
4. If storage is used, verify that settings persist after a page reload.
5. If an external host or dependency is declared, verify its availability separately.
6. Confirm that the script does not run on excluded URLs.
7. Re-check metadata and selectors after target-site updates.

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

- The script does not declare an external analytics endpoint.
- It does not send watch percentage data to an efem360 server.
- Threshold, debug preference and Like statistics are stored through the userscript manager.
- It interacts with YouTube's own Like control.
- YouTube processes the resulting Like action under the signed-in account.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata targets standard desktop and mobile YouTube watch URLs containing a video ID.

The script depends on YouTube's current player timing data and Like-button structure. Changes to the player, navigation lifecycle or button labels may affect its behavior.

<a id="chapter-limits-2"></a>

### Limitations

1. **Account action:** The script performs a real Like action.
2. **Threshold accuracy:** Playback percentage is based on the video element's reported timing and duration.
3. **Player dependency:** YouTube player changes may affect progress monitoring.
4. **Button dependency:** The Like control must be identifiable and interactable.
5. **No automatic undo:** Disabling the script does not remove Likes already submitted.
6. **Statistics are local:** The counter is stored by the userscript manager and is not an authoritative YouTube metric.
7. **No external API:** The current implementation does not rely on a third-party Like service.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**A video is not liked at the expected percentage**

- Check the configured threshold.
- Confirm that the video is a supported watch URL.
- Verify that the Like control is present.
- Check whether YouTube changed the player timing or button structure.

**Videos are liked too early**

Increase the threshold or disable the script. The default value is 50%.

**The statistics do not match YouTube**

The script's counter records its own automatic actions. It may not reflect account actions performed outside the script or later changes to a video's Like state.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Use a test video you are willing to like and compare playback before and after the threshold. The marker displays the target. Reaching it can submit a real like from your account. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and documented behavior. It does not claim live testing across every YouTube player state or account configuration.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Make the real account action clear in the interface and documentation.
- Preserve a safe default threshold and make configuration discoverable.
- Ensure the same video is not repeatedly liked during SPA navigation.
- Recheck playback percentage calculations after player changes.
- Keep the stored statistics description accurate.
- Update this document when threshold behavior or menu commands change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with configurable watch threshold, player-bar indicator, automatic Like action and local statistics. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Smart-Auto-Like.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Smart-Auto-Like.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
