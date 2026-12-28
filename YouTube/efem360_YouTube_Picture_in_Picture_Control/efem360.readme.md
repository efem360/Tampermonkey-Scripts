<div align="center">

# ✦ efem360 YouTube Picture-in-Picture Control

### Prevent YouTube Videos from Entering PiP Mode

**A small userscript that disables Picture-in-Picture on YouTube video elements and hides the corresponding player control.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Picture-in-Picture-Control.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

Picture-in-Picture (PiP) allows a video to be displayed in a separate floating browser window. Some users prefer to keep playback inside the YouTube page and avoid accidentally opening a separate PiP window.

efem360 YouTube Picture-in-Picture Control disables PiP on video elements found on the page and hides YouTube's PiP player button.

The script does not disable normal video playback or change playback quality.

<a id="guide-features"></a>

## Main Features

- Sets `disablePictureInPicture` on existing video elements.
- Adds the `disablepictureinpicture` attribute.
- Processes video elements inserted after initial page load.
- Uses a MutationObserver to inspect newly added elements and descendants.
- Hides the YouTube player PiP button through CSS.
- Requires no configuration panel or persistent settings.

<a id="guide-implementation"></a>

## How It Works

1. The userscript runs after document idle.
2. It finds existing `video` elements and disables their PiP capability.
3. It observes the document for newly inserted elements.
4. When a new element is added, it checks the element itself and any nested video elements.
5. It injects a CSS rule that hides `.ytp-pip-button`.

The implementation uses the browser's video-element PiP property and attribute, alongside YouTube's player-button styling.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Reload a video page.

[Install / open the userscript source](./efem360-YouTube-Picture-in-Picture-Control.js)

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
- No user preference is stored.
- The script changes video-element properties and player-button visibility locally.

## Compatibility

The script matches `www.youtube.com`. It relies on browser support for the HTML video element's Picture-in-Picture controls and YouTube's current player button class.

Other websites and native browser PiP controls outside the matching YouTube page are not targeted.

<a id="guide-limits"></a>

## Limitations

1. **Browser support:** PiP behavior depends on browser implementation.
2. **YouTube selector dependency:** YouTube may rename or replace the player PiP button.
3. **Dynamic content:** Newly inserted video elements must be processed by the observer.
4. **Page scope:** The script targets YouTube's video elements, not all browser media.
5. **No settings:** The current version does not provide an on/off control within the page.
6. **Native browser behavior:** The script cannot guarantee control over every browser-level PiP entry point.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The PiP button is still visible**

- Confirm that the userscript is enabled.
- Reload the YouTube page.
- Check whether YouTube changed the `.ytp-pip-button` class.

**A video still enters PiP**

- Confirm that the video element has been processed.
- Check whether another extension modifies the video element's PiP properties.
- Review browser-specific PiP behavior.

## Development and Maintenance

When updating this script:

- Keep the video property and attribute handling aligned.
- Ensure newly inserted video elements are processed.
- Recheck the YouTube PiP button selector after player updates.
- Avoid changing normal playback behavior.
- Update this document if the browser API or supported host scope changes.

## Verification Status

This document reflects the current source metadata and implementation. It does not claim live testing across every browser or operating system.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with video-element PiP disabling, dynamic element observation and player-button hiding. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `video`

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

- [Userscript source](./efem360-YouTube-Picture-in-Picture-Control.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
