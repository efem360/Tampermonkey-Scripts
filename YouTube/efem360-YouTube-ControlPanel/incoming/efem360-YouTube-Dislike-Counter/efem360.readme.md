<div align="center">

# ✦ efem360 YouTube Dislike Counter

**A userscript that integrates Return YouTube Dislike data into supported YouTube pages, adds dislike/like vote presentation and exposes configuration for colors and vote submission.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Dislike-Counter.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Source copy](https://img.shields.io/badge/Status-Source%20copy-B45309?style=for-the-badge)](#guide-project)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Data Source and Requests](#chapter-implementation-1)
  - [Vote State and Appearance](#chapter-implementation-2)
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

YouTube does not display public dislike counts in its standard interface. Return YouTube Dislike provides an independent estimate and a vote service.

efem360 YouTube Dislike Counter integrates that data into supported YouTube pages. It can display estimated dislike counts, render vote-state indicators, apply color-based feedback and expose settings for the appearance and vote-submission behavior.

The displayed dislike count is an estimate from an external service, not an official YouTube metric.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Retrieves vote data from Return YouTube Dislike.
- Displays estimated dislike information in the YouTube player controls.
- Adds visual like/dislike vote-state indicators.
- Uses color feedback for the vote controls and rating bar.
- Supports configurable appearance settings.
- Exposes a setting to control vote submission.
- Uses userscript manager storage for preferences.
- Observes YouTube's dynamic page and player changes.
- Avoids duplicate initialization for the same page context.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://*.youtube.com/*` |
| Excluded pages | `*://music.youtube.com/*`, `*://*.music.youtube.com/*` |
| Startup phase | `document-end` |
| Requested grants | `GM.getValue`, `GM.setValue`, `GM.deleteValue`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_addStyle` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

This directory contains a standalone source copy. If you test it alongside Master Hub, disable the overlapping module.

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Dislike-Counter.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a video and a Short while the dislike service is available.
2. **Expected result.** Check the estimate on both surfaces.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Data Source and Requests

The script communicates with:

`returnyoutubedislikeapi.com`

The service is independent of YouTube and efem360. The current video identifier is used to retrieve vote information.

If vote submission is enabled and the user interacts with the supported vote controls, the script can submit the vote through the external service. Review the vote-submission setting before enabling it.

<a id="chapter-implementation-2"></a>

### Vote State and Appearance

The source includes state handling for like/dislike controls and applies visual styling based on the available vote data.

Color and display settings are configuration options. Their exact values and defaults are defined in the source and userscript menu.

The script does not change the user's YouTube account Like state through YouTube's own account API. Its vote data and vote submission are handled through Return YouTube Dislike.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript starts at `document-start`.
2. It identifies the current video and relevant player controls.
3. It requests vote data from Return YouTube Dislike.
4. It reads the returned counts and vote-state information.
5. It renders the dislike indicator and color feedback.
6. It observes page/player changes and refreshes the display for a new video.
7. If enabled, vote interactions are submitted to the external service.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_xmlhttpRequest`, `GM_registerMenuCommand` |
| Connected host | `returnyoutubedislikeapi.com` |
| Frame behavior | `@noframes` |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Beğenmeme Sayacı` |
| Version | `1.0.0` |
| Matched URLs | `*://*.youtube.com/*` |
| Excluded URLs | `*://music.youtube.com/*`<br>`*://*.music.youtube.com/*` |
| Execution stage | `document-end` |
| Grants | `GM.getValue`<br>`GM.setValue`<br>`GM.deleteValue`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_deleteValue`<br>`GM_addStyle` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js` |

#### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Example DOM selectors found in the source: `svg`, `like-button-view-model`, `button`, `[data-ryd-video-id]`, `button, tp-yt-paper-button#button`, `ytd-watch-flexy, ytd-watch-grid`, `ytd-reel-video-renderer`, `reel-action-bar-view-model`

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

#### Storage, Network, and Dependencies

Literal storage keys found in the source: No persistent storage call with a literal key was found.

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

### Privacy and External Communication

- The current video identifier is sent to Return YouTube Dislike to request vote data.
- If vote submission is enabled, vote interactions may be sent to that service.
- Preferences are stored through the userscript manager.
- The script does not declare an efem360-owned vote database.
- Return YouTube Dislike is an independent external service.

Review the external service's privacy terms and the script's vote-submission configuration. Do not assume vote interactions remain local.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets standard YouTube web pages and excludes frames.

It depends on the current YouTube player controls and the Return YouTube Dislike API response format. Player redesigns or API changes can affect display and vote handling.

<a id="chapter-limits-2"></a>

### Limitations

1. **Estimated metric:** Dislike counts are supplied by an independent service, not YouTube.
2. **External dependency:** Data availability depends on Return YouTube Dislike.
3. **Vote submission:** When enabled, vote interactions are sent to the external service.
4. **Player DOM dependency:** YouTube can change the location and structure of vote controls.
5. **Coverage:** Some videos may not have vote data.
6. **No official account metric:** The displayed count is not a YouTube Studio or account report.
7. **Manager storage:** Preferences depend on the userscript manager's storage implementation.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**No dislike data appears**

- Check whether the current video has data in Return YouTube Dislike.
- Inspect network errors for the connected host.
- Confirm that the player controls have loaded.

**Vote state or colors look incorrect**

Review the appearance settings and the data returned by the service. YouTube may have changed the player control structure.

**Vote submission is not desired**

Disable the vote-submission option in the userscript settings. Displaying an estimate and submitting a vote are separate behaviors.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a video and a Short while the dislike service is available. Check the estimate on both surfaces. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and integration model. It does not claim that every video has data or that the external estimate matches YouTube's internal counts.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep estimate display separate from vote submission.
- Make external vote submission behavior explicit in the settings.
- Keep API request and response handling aligned with the service.
- Recheck player selectors after YouTube updates.
- Avoid describing estimated counts as official metrics.
- Update this document when settings, vote handling or API behavior changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented Return YouTube Dislike integration with vote-state presentation and configurable vote behavior. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Dislike-Counter.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Return YouTube Dislike is an independent third-party service. Refer to the repository license and source notices for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Dislike-Counter.js)
- [Return YouTube Dislike](https://returnyoutubedislikeapi.com/)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
