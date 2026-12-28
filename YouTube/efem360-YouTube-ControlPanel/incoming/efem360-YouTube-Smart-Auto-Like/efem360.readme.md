<div align="center">

# ✦ efem360 YouTube Smart Auto Like

### Like a Video After a Configured Watch Percentage

**A userscript that can submit a real YouTube Like action when the current video reaches the user's configured watched-percentage threshold.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Smart-Auto-Like.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

Liking a video after watching a chosen portion of it normally requires the viewer to monitor playback and click the Like button manually.

efem360 YouTube Smart Auto Like monitors the current watch page and attempts to click YouTube's Like control when the watched percentage reaches a configured threshold.

This action changes the user's YouTube account state. It is not merely a visual indicator. Review the threshold and disable the script if automatic Likes are not desired.



## Archived Source Copy

This directory preserves a separate incoming copy of the Smart Auto Like userscript inside the YouTube ControlPanel source collection. The standalone project folder remains the primary location for the independently maintained script. This copy is retained for source comparison and ControlPanel integration work.

<a id="guide-features"></a>

## Main Features

- Monitors the current YouTube watch page.
- Calculates the watched percentage from video playback time and duration.
- Uses a configurable threshold.
- Defaults to a 50% watched threshold in the current source.
- Displays the target percentage on the player bar.
- Tracks automatic Like statistics.
- Stores threshold, debug preference and statistics through userscript manager storage.
- Provides Tampermonkey menu commands for configuration.

## Threshold Behavior

The current default threshold is 50%.

When the current video's watched percentage reaches the configured value, the script attempts to activate YouTube's Like control.

The threshold is intended to be adjustable. A lower threshold causes the Like action to be attempted earlier; a higher threshold waits for a larger portion of the video to be watched.

## Important: This Performs a Real Like

When the threshold is reached, the script interacts with YouTube's actual Like control.

As a result:

- The video may be added to the account's liked videos.
- The action is associated with the signed-in YouTube account.
- The script may change account state without a separate confirmation for each video.
- Disabling the userscript prevents future automatic actions but does not undo Likes already submitted.

If automatic Likes are not wanted, disable the script or set the threshold/configuration so the action does not run.

## Statistics and Stored Settings

The source uses userscript manager storage for:

- `likePercentage`: configured watch threshold.
- `debugMode`: diagnostic logging preference.
- `likedCount`: automatic Like count statistic.

The stored statistic is a script-maintained counter. It is not an official account report from YouTube and may not reflect Likes that were later removed or changed outside the script.

<a id="guide-implementation"></a>

## How It Works

1. The userscript runs on a standard YouTube watch URL.
2. It reads the configured threshold and stored statistics.
3. It identifies the current video and player.
4. It monitors playback progress.
5. It calculates the watched percentage.
6. When the threshold is reached and the video has not already been processed by the current runtime, it attempts to click the Like control.
7. It updates the local statistic and the player-bar target indicator.

The exact interaction depends on YouTube's current player and Like-button DOM structure.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Review the default threshold and menu settings.
5. Enable it on YouTube watch pages.

[Install / open the userscript source](./efem360-YouTube-Smart-Auto-Like.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop and mobile watch URLs |
| Version | `1.0.0` |
| Execution timing | `document-end` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |
| External API | None declared |
| Persistent storage | Userscript manager storage |

## Privacy and Data Handling

- The script does not declare an external analytics endpoint.
- It does not send watch percentage data to an efem360 server.
- Threshold, debug preference and Like statistics are stored through the userscript manager.
- It interacts with YouTube's own Like control.
- YouTube processes the resulting Like action under the signed-in account.

## Compatibility

The metadata targets standard desktop and mobile YouTube watch URLs containing a video ID.

The script depends on YouTube's current player timing data and Like-button structure. Changes to the player, navigation lifecycle or button labels may affect its behavior.

<a id="guide-limits"></a>

## Limitations

1. **Account action:** The script performs a real Like action.
2. **Threshold accuracy:** Playback percentage is based on the video element's reported timing and duration.
3. **Player dependency:** YouTube player changes may affect progress monitoring.
4. **Button dependency:** The Like control must be identifiable and interactable.
5. **No automatic undo:** Disabling the script does not remove Likes already submitted.
6. **Statistics are local:** The counter is stored by the userscript manager and is not an authoritative YouTube metric.
7. **No external API:** The current implementation does not rely on a third-party Like service.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**A video is not liked at the expected percentage**

- Check the configured threshold.
- Confirm that the video is a supported watch URL.
- Verify that the Like control is present.
- Check whether YouTube changed the player timing or button structure.

**Videos are liked too early**

Increase the threshold or disable the script. The default value is 50%.

**The statistics do not match YouTube**

The script's counter records its own automatic actions. It may not reflect account actions performed outside the script or later changes to a video's Like state.

## Development and Maintenance

When updating this script:

- Make the real account action clear in the interface and documentation.
- Preserve a safe default threshold and make configuration discoverable.
- Ensure the same video is not repeatedly liked during SPA navigation.
- Recheck playback percentage calculations after player changes.
- Keep the stored statistics description accurate.
- Update this document when threshold behavior or menu commands change.

## Verification Status

This document reflects the current source metadata and documented behavior. It does not claim live testing across every YouTube player state or account configuration.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with configurable watch threshold, player-bar indicator, automatic Like action and local statistics. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Example DOM selectors found in the source: `video`, `button`, `#autoLikerMarker`, `.ytp-progress-bar`

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

### Storage, Network, and Dependencies

Literal storage keys found in the source: `likePercentage`, `debugMode`, `likedCount`, `totalWatchTime`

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

- [Userscript source](./efem360-YouTube-Smart-Auto-Like.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
