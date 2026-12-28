<div align="center">

# ✦ efem360 YouTube Show Dislike Counts

### Display Return YouTube Dislike Estimates

**A userscript that retrieves estimated dislike information from Return YouTube Dislike and displays it beside YouTube's Like controls on supported video and Shorts pages.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Show-Dislike-Counts.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube's standard interface does not publicly display dislike counts for videos. Return YouTube Dislike provides an independent estimate based on its own data and methodology.

efem360 YouTube Show Dislike Counts retrieves that estimate and inserts a count indicator near the Like controls on supported YouTube video and Shorts pages.

The displayed value is not an official YouTube count. It may differ from the actual number of dislikes and may be unavailable for videos that have no data in the external service.

<a id="guide-features"></a>

## Main Features

- Extracts the current video ID from the watch URL or Shorts route.
- Validates the video ID format before making a request.
- Requests dislike information from Return YouTube Dislike.
- Displays the returned estimate near YouTube's Like controls.
- Supports standard watch pages and Shorts.
- Caches retrieved results in memory during the current page session.
- Observes page changes and rebuilds the indicator when navigation changes the video.
- Avoids duplicate indicators when the page re-renders.

## Data Source

The script uses:

`https://returnyoutubedislikeapi.com`

The API is an external service independent of YouTube and efem360.

The script uses the video identifier to request the corresponding vote data. The response is used to display the estimated dislike count.

## Video ID Handling

The source extracts the video ID from:

- The `v` query parameter on standard watch pages.
- The route segment after `/shorts/` on Shorts pages.

It validates the identifier against the expected 11-character YouTube video-ID character set before requesting data.

Invalid or missing IDs are not used for an API request.

## Display Placement

The script searches for the Like/dislike control area using supported YouTube selectors.

When a suitable anchor is available, it inserts the estimate near the existing Like controls. If YouTube changes the control structure, the indicator may not be placed until the selectors are updated.

## Request and Cache Behavior

- The API request is made for the current video ID.
- Results are cached in an in-memory `Map`.
- The cache is limited to the current page execution; it is not a persistent user database.
- When navigation changes the current video, the script checks the new ID and updates the displayed indicator.
- The page observer allows the indicator to be recreated when YouTube rebuilds the control area.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add it to the manager.
4. Enable it on YouTube.
5. Open a standard video or Shorts page.

[Install / open the userscript source](./efem360-YouTube-Show-Dislike-Counts.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Excluded host | YouTube Music |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External service | Return YouTube Dislike |
| Persistent storage | In-memory cache only |

## Privacy and External Communication

- The script does not collect account credentials.
- It does not send data to an efem360 server.
- It sends the current video ID to Return YouTube Dislike to request vote data.
- It does not upload the user's watch history.
- Retrieved values are cached in memory for the current page session.

The video ID is disclosed to the external Return YouTube Dislike service. Review that service's privacy and availability information separately.

## Compatibility

The metadata targets desktop and mobile YouTube web pages and excludes YouTube Music.

The script depends on:

- YouTube's current video URL formats.
- The Like-control DOM structure.
- The availability and response format of Return YouTube Dislike.

<a id="guide-limits"></a>

## Limitations

1. **Estimated data:** Dislike values are estimates supplied by Return YouTube Dislike, not official YouTube counts.
2. **External service:** Results depend on the third-party API's availability.
3. **Data coverage:** Some videos may not have an estimate.
4. **DOM dependency:** YouTube can change the Like control selectors.
5. **Route dependency:** Video IDs must be available in the expected URL format.
6. **No account modification:** The script displays data; it does not like or dislike videos.
7. **No persistent cache:** The in-memory cache is lost when the page context is discarded.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No dislike count appears**

- Confirm that the video ID is valid.
- Check whether the Return YouTube Dislike service has data for the video.
- Check browser network errors for the API request.
- Inspect whether YouTube changed the Like-control container.

**The count is different from another source**

The displayed value is an independent estimate. It is not guaranteed to match YouTube's internal count.

**The indicator disappears after navigation**

YouTube may have rebuilt the Like-control area. The observer should reprocess the page; selector changes may require a script update.

## Development and Maintenance

When updating this script:

- Keep the video ID validation strict.
- Keep the external API clearly identified as an independent data source.
- Do not describe the estimate as an official YouTube count.
- Recheck the API response format and Like-control selectors.
- Ensure the cache is keyed by video ID.
- Update this document when endpoint or supported route behavior changes.

## Verification Status

This document describes the current source metadata and API integration. It does not claim that every video has data or that the external estimate is accurate for every case.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version with video-ID validation, Return YouTube Dislike lookup, in-memory caching and Like-area indicator. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Return YouTube Dislike is an independent third-party service. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Beğenmeme Sayılarını Göster` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Excluded URLs | `*://music.youtube.com/*` |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Show_Dislike_Counts` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js` |

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`, `setTimeout`

Example DOM selectors: `#segmented-like-button`, `ytd-segmented-like-dislike-button-renderer #top-level-buttons-computed`, `#top-level-buttons-computed`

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

- [Userscript source](./efem360-YouTube-Show-Dislike-Counts.js)
- [Return YouTube Dislike](https://returnyoutubedislikeapi.com/)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
