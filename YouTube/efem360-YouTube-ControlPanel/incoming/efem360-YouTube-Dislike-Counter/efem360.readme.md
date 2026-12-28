<div align="center">

# ✦ efem360 YouTube Dislike Counter

### Restore Dislike Estimates, Vote State and Color Indicators

**A userscript that integrates Return YouTube Dislike data into supported YouTube pages, adds dislike/like vote presentation and exposes configuration for colors and vote submission.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Dislike-Counter.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube does not display public dislike counts in its standard interface. Return YouTube Dislike provides an independent estimate and a vote service.

efem360 YouTube Dislike Counter integrates that data into supported YouTube pages. It can display estimated dislike counts, render vote-state indicators, apply color-based feedback and expose settings for the appearance and vote-submission behavior.

The displayed dislike count is an estimate from an external service, not an official YouTube metric.

<a id="guide-features"></a>

## Main Features

- Retrieves vote data from Return YouTube Dislike.
- Displays estimated dislike information in the YouTube player controls.
- Adds visual like/dislike vote-state indicators.
- Uses color feedback for the vote controls and rating bar.
- Supports configurable appearance settings.
- Exposes a setting to control vote submission.
- Uses userscript manager storage for preferences.
- Observes YouTube's dynamic page and player changes.
- Avoids duplicate initialization for the same page context.

## Data Source and Requests

The script communicates with:

`returnyoutubedislikeapi.com`

The service is independent of YouTube and efem360. The current video identifier is used to retrieve vote information.

If vote submission is enabled and the user interacts with the supported vote controls, the script can submit the vote through the external service. Review the vote-submission setting before enabling it.

## Vote State and Appearance

The source includes state handling for like/dislike controls and applies visual styling based on the available vote data.

Color and display settings are configuration options. Their exact values and defaults are defined in the source and userscript menu.

The script does not change the user's YouTube account Like state through YouTube's own account API. Its vote data and vote submission are handled through Return YouTube Dislike.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts at `document-start`.
2. It identifies the current video and relevant player controls.
3. It requests vote data from Return YouTube Dislike.
4. It reads the returned counts and vote-state information.
5. It renders the dislike indicator and color feedback.
6. It observes page/player changes and refreshes the display for a new video.
7. If enabled, vote interactions are submitted to the external service.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager that supports the declared GM APIs.
2. Open the source file below.
3. Add the userscript to your manager.
4. Review the vote-submission and appearance settings.
5. Open a supported YouTube watch page.

[Install / open the userscript source](./efem360-YouTube-Dislike-Counter.js)

## Metadata and Runtime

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

## Privacy and External Communication

- The current video identifier is sent to Return YouTube Dislike to request vote data.
- If vote submission is enabled, vote interactions may be sent to that service.
- Preferences are stored through the userscript manager.
- The script does not declare an efem360-owned vote database.
- Return YouTube Dislike is an independent external service.

Review the external service's privacy terms and the script's vote-submission configuration. Do not assume vote interactions remain local.

## Compatibility

The script targets standard YouTube web pages and excludes frames.

It depends on the current YouTube player controls and the Return YouTube Dislike API response format. Player redesigns or API changes can affect display and vote handling.

<a id="guide-limits"></a>

## Limitations

1. **Estimated metric:** Dislike counts are supplied by an independent service, not YouTube.
2. **External dependency:** Data availability depends on Return YouTube Dislike.
3. **Vote submission:** When enabled, vote interactions are sent to the external service.
4. **Player DOM dependency:** YouTube can change the location and structure of vote controls.
5. **Coverage:** Some videos may not have vote data.
6. **No official account metric:** The displayed count is not a YouTube Studio or account report.
7. **Manager storage:** Preferences depend on the userscript manager's storage implementation.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No dislike data appears**

- Check whether the current video has data in Return YouTube Dislike.
- Inspect network errors for the connected host.
- Confirm that the player controls have loaded.

**Vote state or colors look incorrect**

Review the appearance settings and the data returned by the service. YouTube may have changed the player control structure.

**Vote submission is not desired**

Disable the vote-submission option in the userscript settings. Displaying an estimate and submitting a vote are separate behaviors.

## Development and Maintenance

When updating this script:

- Keep estimate display separate from vote submission.
- Make external vote submission behavior explicit in the settings.
- Keep API request and response handling aligned with the service.
- Recheck player selectors after YouTube updates.
- Avoid describing estimated counts as official metrics.
- Update this document when settings, vote handling or API behavior changes.

## Verification Status

This document reflects the current source metadata and integration model. It does not claim that every video has data or that the external estimate matches YouTube's internal counts.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented Return YouTube Dislike integration with vote-state presentation and configurable vote behavior. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Return YouTube Dislike is an independent third-party service. Refer to the repository license and source notices for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Example DOM selectors found in the source: `svg`, `like-button-view-model`, `button`, `[data-ryd-video-id]`, `button, tp-yt-paper-button#button`, `ytd-watch-flexy, ytd-watch-grid`, `ytd-reel-video-renderer`, `reel-action-bar-view-model`

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

### Storage, Network, and Dependencies

Literal storage keys found in the source: No persistent storage call with a literal key was found.

No additional `@connect` permission is declared.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the script on a matching page and inspect initialization.
2. Verify the primary feature against its target page element.
3. If DOM observation is used, check behavior after dynamic content and SPA navigation.
4. If storage is used, verify that settings persist after a page reload.
5. If an external host or dependency is declared, verify its availability separately.
6. Confirm that the script does not run on excluded URLs.
7. Re-check metadata and selectors after target-site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./efem360-YouTube-Dislike-Counter.js)
- [Return YouTube Dislike](https://returnyoutubedislikeapi.com/)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
