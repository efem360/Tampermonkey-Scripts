<div align="center">

# ✦ efem360 YouTube Hide Members-Only Videos

### Remove Members-Only Video Cards from Supported Feeds

**A userscript that hides YouTube video cards carrying a recognized "Members only" badge across supported desktop and mobile layouts.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.1?style=for-the-badge)](./efem360-YouTube-Hide-Members-Only-Videos.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

Members-only videos can appear in YouTube feeds, search results, playlists and recommendation areas even when the current viewer cannot access them.

efem360 YouTube Hide Members-Only Videos scans supported video-card structures for a recognizable Members-only badge and hides the matching card.

The script changes the visible page layout only. It does not grant channel membership, unlock restricted playback, or change the viewer's account permissions.

<a id="guide-features"></a>

## Main Features

- Detects recognized Members-only labels on supported video cards.
- Hides matching cards in desktop YouTube layouts.
- Hides matching cards in mobile YouTube layouts.
- Supports multiple YouTube renderer structures.
- Checks badge text and accessibility label values.
- Processes content added after initial page load.
- Uses a MutationObserver to follow dynamic page updates.
- Runs early to reduce the time restricted cards remain visible.

## Detection Scope

The source targets several video-card renderer types, including rich-item, video, grid, compact, playlist, reel and newer lockup-style structures, as well as mobile renderer variants.

For each candidate card, the script checks the relevant badge area for recognized Members-only text or accessible label values.

The exact renderer coverage depends on the current source selectors and the markup YouTube provides.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts at `document-start`.
2. It observes the YouTube page content container.
3. It identifies supported video-card elements.
4. It checks badge text and accessibility labels.
5. When a Members-only badge is recognized, it hides the corresponding card.
6. A MutationObserver processes cards inserted during scrolling, navigation and feed updates.

The script does not need to retrieve membership data from an external service. It uses the badge information already rendered by YouTube.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add it to the manager.
4. Enable it on YouTube.
5. Reload the home page or another supported video-card surface.

[Install / open the userscript source](./efem360-YouTube-Hide-Members-Only-Videos.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Version | `1.0.1` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

## Privacy and Data Handling

- The script does not collect account information.
- It does not contact a project-owned server.
- It does not use an external membership lookup API.
- It does not store a list of channels or videos.
- It inspects labels already present in the YouTube page.
- Its action is limited to hiding matching DOM elements.

YouTube continues to control membership status, video access, and the information it sends to the browser.

## Compatibility

The script matches desktop and mobile YouTube web domains.

It depends on YouTube's current renderer names, badge text, accessibility labels and page-container structure. A new card renderer or a changed badge label may not be recognized until the script is updated.

<a id="guide-limits"></a>

## Limitations

1. **Badge-dependent:** A card is hidden only when the script can recognize the Members-only label.
2. **No membership bypass:** The script does not grant access to members-only videos.
3. **No account changes:** It does not modify subscriptions, memberships or permissions.
4. **Renderer coverage:** Newly introduced or unusual card types may not be covered.
5. **Language variation:** Badge wording may differ by interface language or future YouTube changes.
6. **Dynamic content:** Newly inserted cards must be observed and processed.
7. **Visual filtering only:** Hiding a card does not remove the video from YouTube or change its availability.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**Members-only cards remain visible**

- Confirm that the userscript is enabled.
- Reload the page.
- Check whether the card visibly contains a Members-only badge.
- Inspect whether YouTube changed the badge text or renderer structure.

**A normal video is hidden**

The script relies on recognized badge text and accessibility labels. Check the card's visible label and report the page type and relevant console details.

**Filtering stops after scrolling**

YouTube may have changed the dynamic renderer or page container. Verify that the MutationObserver still receives changes and that the new card type is covered.

## Development and Maintenance

When updating the script:

- Keep the desktop and mobile renderer lists synchronized with the actual source.
- Prefer explicit badge matching over broad text matching.
- Verify that only the intended card is hidden.
- Recheck localized badge text after YouTube interface changes.
- Keep the distinction between hiding cards and bypassing membership access explicit.
- Update this document when renderer coverage or matching rules change.

## Verification Status

This document describes the current source metadata and detection approach. It does not claim that every YouTube card renderer, language, or page type has been tested live.

## Version History

| Version | Notes |
|---|---|
| 1.0.1 | Recognizes Turkish membership badges and cleans up observers and hidden-card classes when the preview module stops. |
| 1.0.0 | Initial documented version with desktop/mobile card detection and dynamic Members-only filtering. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Katıla Özel Videoları Gizle` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js` |

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `ytd-rich-item-renderer`, `yt-lockup-view-model`, `[hidden]`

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

- [Userscript source](./efem360-YouTube-Hide-Members-Only-Videos.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
