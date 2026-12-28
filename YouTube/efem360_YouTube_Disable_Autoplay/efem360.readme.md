<div align="center">

# ✦ efem360 YouTube Disable Autoplay

### Prevent Automatic Playback in Supported YouTube Surfaces

**A userscript that attempts to prevent autoplay in playlists, channel trailers, home-page previews and Shorts.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Disable-Autoplay.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube can start playback automatically in several contexts, including playlist progression, channel trailers, home-page previews and Shorts.

efem360 YouTube Disable Autoplay monitors supported player and preview elements and attempts to prevent those items from starting without an explicit user action.

The script is not a universal browser-level autoplay blocker. Its behavior is limited to the YouTube page elements and playback paths covered by its source code.

<a id="guide-features"></a>

## Main Features

- Targets playlist autoplay behavior.
- Targets channel trailer playback.
- Targets home-page video previews.
- Targets Shorts autoplay behavior.
- Detects dynamically inserted page elements.
- Uses asynchronous selector handling and a MutationObserver to process new elements.
- Runs on the standard desktop YouTube host.
- Requires no settings panel or external service.

## Supported Contexts

The current userscript description identifies these scenarios:

- Playlist videos.
- Channel trailer videos.
- Home-page previews.
- Shorts videos.

Other video playback contexts may not be covered by the current implementation.

<a id="guide-implementation"></a>

## How It Works

The script starts after YouTube's document-idle stage and establishes an observer for matching elements.

When relevant elements are added to the page, the observer checks them against the configured selectors and invokes the corresponding handling logic.

This approach is necessary because YouTube frequently replaces or appends page elements while scrolling and navigating without a full page reload.

The script attempts to prevent supported autoplay paths. It does not remove the video element or disable the browser's media engine.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add it to the manager.
4. Enable it on YouTube.
5. Reload YouTube and test the supported autoplay contexts.

[Install / open the userscript source](./efem360-YouTube-Disable-Autoplay.js)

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
- No network request is initiated by the script.
- No playback history or preferences are stored.
- The script observes and handles YouTube page elements locally in the browser.

## Compatibility

The metadata targets `www.youtube.com`. The script relies on YouTube's current player, preview, playlist and Shorts DOM structures.

Because YouTube uses a dynamic single-page application, the relevant elements can be replaced after initial page load. The observer is intended to process such changes.

<a id="guide-limits"></a>

## Limitations

1. **Scenario-specific:** Only autoplay paths covered by the source are handled.
2. **Website changes:** YouTube can change player attributes, preview renderers and Shorts behavior.
3. **Not a global blocker:** Other websites and unrelated media elements are outside the script's scope.
4. **User-initiated playback:** The script is intended to prevent automatic starts, not to disable normal playback after a user action.
5. **No configuration panel:** The current version does not expose per-context enable/disable settings.
6. **No guarantee of complete coverage:** New YouTube autoplay paths may not be recognized.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**A preview still starts automatically**

- Confirm that the script is enabled.
- Reload YouTube.
- Check whether the preview uses a renderer or element not covered by the current selectors.

**Playlist videos still advance**

The script may not cover every playlist/player state. Check whether YouTube changed its playlist autoplay control or player initialization behavior.

**Shorts still advance or play**

YouTube may have changed the Shorts renderer or playback lifecycle. Recheck the current source selectors and observer behavior.

## Development and Maintenance

When updating this script:

- Keep the supported autoplay scenarios explicit.
- Verify each scenario separately rather than assuming one player selector covers all of them.
- Recheck asynchronous element discovery after YouTube DOM changes.
- Avoid changing normal user-initiated playback unless explicitly intended.
- Update this document when new autoplay contexts are added or removed.

## Verification Status

This document describes the current source metadata and declared scope. It does not claim that every autoplay scenario or YouTube page type has been tested live.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version for supported playlist, trailer, home-preview and Shorts autoplay paths. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Otomatik Oynatmayı Kapat` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Disable_Autoplay` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js` |

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `#playlist-actions #end-actions #flexible-item-buttons`, `ytd-channel-video-player-renderer`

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

- [Userscript source](./efem360-YouTube-Disable-Autoplay.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
