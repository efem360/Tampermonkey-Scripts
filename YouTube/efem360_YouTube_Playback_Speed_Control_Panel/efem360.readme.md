<div align="center">

# ✦ efem360 YouTube Playback Speed Control Panel

### Select Playback Speeds from 0.5x to 5.0x

**A userscript that adds playback-speed controls to the YouTube player bar in 0.5x increments.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Playback-Speed-Control-Panel.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube's built-in speed menu provides a limited set of playback-rate choices. This userscript adds a compact speed control to the player bar, allowing the viewer to select rates from 0.5x through 5.0x.

The selected value is applied to the current HTML video element through its `playbackRate` property.

<a id="guide-features"></a>

## Main Features

- Adds a playback-speed control to the YouTube player bar.
- Offers ten speed values in 0.5x increments.
- Supports speeds from 0.5x to 5.0x.
- Starts with 1.0x as the default selected speed.
- Applies the selected rate to the current video element.
- Updates the visible control state when the speed changes.
- Observes player changes and avoids duplicate controls on the same video.
- Requires no external API or persistent storage.

## Available Speeds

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

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts after document idle.
2. It locates the current video element.
3. It adds a speed control to the player interface.
4. When the viewer selects a speed, the script updates the selected index.
5. It assigns the corresponding value to `video.playbackRate`.
6. It updates the visible speed indicator.
7. A watched-video set helps prevent duplicate control initialization.

The script controls the browser's existing video element. It does not transcode or modify the media file.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Open a video and use the speed control on the player bar.

[Install / open the userscript source](./efem360-YouTube-Playback-Speed-Control-Panel.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

## Privacy and Data Handling

- No account information is collected.
- No external service is contacted.
- No network request is initiated.
- No playback preference is stored persistently.
- The script changes the playback-rate property of the current video element.

## Compatibility

The userscript targets `www.youtube.com` and depends on the current player-bar DOM structure and HTML video element.

Browser media implementations may impose practical limits on very high playback rates. A displayed speed option does not guarantee that every video/browser combination will play smoothly at that rate.

<a id="guide-limits"></a>

## Limitations

1. **Player dependency:** YouTube can change the player bar or control insertion points.
2. **Browser limits:** High playback rates may be constrained by the browser or media pipeline.
3. **Video replacement:** A new video element may require the control to be initialized again.
4. **No persistent speed:** The current implementation does not document a saved speed preference.
5. **No external engine:** The script uses the browser's native video playback-rate property.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The speed control is missing**

- Confirm that the userscript is enabled.
- Reload the YouTube watch page.
- Check whether the current player has loaded a video element.
- Inspect whether YouTube changed the player-bar structure.

**The speed value changes but playback does not**

The browser or media pipeline may not support the selected rate for the current playback state. Try a lower rate.

**The control appears more than once**

The source includes duplicate-initialization protection. If YouTube changes how it replaces the player, the video-binding logic may need adjustment.

## Development and Maintenance

When updating this script:

- Keep the speed array and documentation synchronized.
- Preserve 1.0x as the default unless the intended behavior changes.
- Ensure the selected rate is applied to the current video element.
- Recheck player-bar insertion after YouTube UI updates.
- Avoid claiming that the browser guarantees smooth playback at 5.0x.

## Verification Status

This document reflects the current source metadata and speed configuration. It does not claim live playback testing at every speed across all browsers.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with ten player-bar speed choices from 0.5x to 5.0x. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `setTimeout`

Example DOM selectors: `video`, `.ytp-right-controls`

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

- [Userscript source](./efem360-YouTube-Playback-Speed-Control-Panel.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
