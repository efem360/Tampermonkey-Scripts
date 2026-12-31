<div align="center">

# ✦ efem360 YouTube Show Dislike Counts

**A userscript that retrieves estimated dislike information from Return YouTube Dislike and displays it beside YouTube's Like controls on supported video and Shorts pages.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360.readme.tr.md)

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
  - [Data Source](#chapter-implementation-1)
  - [Video ID Handling](#chapter-implementation-2)
  - [Display Placement](#chapter-implementation-3)
  - [Request and Cache Behavior](#chapter-implementation-4)
  - [Metadata and Runtime](#chapter-implementation-5)
  - [Source-Level Technical Reference](#chapter-implementation-6)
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

YouTube's standard interface does not publicly display dislike counts for videos. Return YouTube Dislike provides an independent estimate based on its own data and methodology.

efem360 YouTube Show Dislike Counts retrieves that estimate and inserts a count indicator near the Like controls on supported YouTube video and Shorts pages.

The displayed value is not an official YouTube count. It may differ from the actual number of dislikes and may be unavailable for videos that have no data in the external service.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Extracts the current video ID from the watch URL or Shorts route.
- Validates the video ID format before making a request.
- Requests dislike information from Return YouTube Dislike.
- Displays the returned estimate near YouTube's Like controls.
- Supports standard watch pages and Shorts.
- Caches retrieved results in memory during the current page session.
- Observes page changes and rebuilds the indicator when navigation changes the video.
- Avoids duplicate indicators when the page re-renders.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Excluded pages | `*://music.youtube.com/*` |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js). The **Raw** button there opens the same installation file. Greasy Fork installations use the distribution service's update mechanism; development-main update URLs are not embedded.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a video and a Short while the dislike service is available.
2. **Expected result.** Check the estimate on both surfaces.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Data Source

The script uses:

`https://returnyoutubedislikeapi.com`

The API is an external service independent of YouTube and efem360.

The script uses the video identifier to request the corresponding vote data. The response is used to display the estimated dislike count.

<a id="chapter-implementation-2"></a>

### Video ID Handling

The source extracts the video ID from:

- The `v` query parameter on standard watch pages.
- The route segment after `/shorts/` on Shorts pages.

It validates the identifier against the expected 11-character YouTube video-ID character set before requesting data.

Invalid or missing IDs are not used for an API request.

<a id="chapter-implementation-3"></a>

### Display Placement

The script searches for the Like/dislike control area using supported YouTube selectors.

When a suitable anchor is available, it inserts the estimate near the existing Like controls. If YouTube changes the control structure, the indicator may not be placed until the selectors are updated.

<a id="chapter-implementation-4"></a>

### Request and Cache Behavior

**Data provider and privacy:** The visible `≈` marks an estimate; the `RYD` link credits [Return YouTube Dislike](https://www.returnyoutubedislike.com/). When the script is enabled it sends only the valid current watch/Shorts video ID to the [official read-only GET API](https://www.returnyoutubedislike.com/docs/fetching). No credentials or page referrer are sent (credentials omit/no-referrer); the service can receive ordinary connection metadata such as the IP address. It never votes, modifies accounts, requests media or sends a video file. Disable or do not install the script if you do not want this third-party lookup.

**Request limits:** Concurrent lookups for the same ID are coalesced. Success is cached for 15 minutes and errors for one minute; the page cache is capped at 256 results. Per page context, queries start no closer than two seconds apart with a 9,000-per-24-hour ceiling and a 10-second timeout. A 429 pauses new queries for at least 60 seconds or the server's longer Retry-After period. Redirects are rejected. [API usage/attribution terms](https://github.com/Anarios/return-youtube-dislike#api-documentation).


- The API request is made for the current video ID.
- Results are cached in an in-memory `Map`.
- The cache is limited to the current page execution; it is not a persistent user database.
- When navigation changes the current video, the script checks the new ID and updates the displayed indicator.
- The page observer allows the indicator to be recreated when YouTube rebuilds the control area.

<a id="chapter-implementation-5"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Excluded host | YouTube Music |
| Version | `1.0.1` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External service | Return YouTube Dislike |
| Persistent storage | In-memory cache only |

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Beğenmeme Sayılarını Göster` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Excluded URLs | `*://music.youtube.com/*` |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts` |
| Update URL | Distribution service / dağıtım hizmeti |
| Download URL | Distribution service / dağıtım hizmeti |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`, `setTimeout`

Example DOM selectors: `#segmented-like-button`, `ytd-segmented-like-dislike-button-renderer #top-level-buttons-computed`, `#top-level-buttons-computed`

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

### Privacy and External Communication

- The script does not collect account credentials.
- It does not send data to an efem360 server.
- It sends the current video ID to Return YouTube Dislike to request vote data.
- It does not upload the user's watch history.
- Retrieved values are cached in memory for the current page session.

The video ID is disclosed to the external Return YouTube Dislike service. Review that service's privacy and availability information separately.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata targets desktop and mobile YouTube web pages and excludes YouTube Music.

The script depends on:

- YouTube's current video URL formats.
- The Like-control DOM structure.
- The availability and response format of Return YouTube Dislike.

<a id="chapter-limits-2"></a>

### Limitations

1. **Estimated data:** Dislike values are estimates supplied by Return YouTube Dislike, not official YouTube counts.
2. **External service:** Results depend on the third-party API's availability.
3. **Data coverage:** Some videos may not have an estimate.
4. **DOM dependency:** YouTube can change the Like control selectors.
5. **Route dependency:** Video IDs must be available in the expected URL format.
6. **No account modification:** The script displays data; it does not like or dislike videos.
7. **No persistent cache:** The in-memory cache is lost when the page context is discarded.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**No dislike count appears**

- Confirm that the video ID is valid.
- Check whether the Return YouTube Dislike service has data for the video.
- Check browser network errors for the API request.
- Inspect whether YouTube changed the Like-control container.

**The count is different from another source**

The displayed value is an independent estimate. It is not guaranteed to match YouTube's internal count.

**The indicator disappears after navigation**

YouTube may have rebuilt the Like-control area. The observer should reprocess the page; selector changes may require a script update.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

**1.0.1 controlled verification:** 13/13 Node scenarios with synthetic DOM, mocked API and virtual timing passed. The earlier script left late-mounted/replaced controls blank or stale. The candidate covered late mounting, control replacement, cloned badge cleanup, navigation, Shorts late anchor, response identity rejection, 429 backoff, omission of credentials/referrer, and no request on non-watch URLs. No live YouTube, RYD server, account, media or fresh manager test was performed.


| Scenario | Manual check |
|---|---|
| First use | Open a video and a Short while the dislike service is available. Check the estimate on both surfaces. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document describes the current source metadata and API integration. It does not claim that every video has data or that the external estimate is accurate for every case.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the video ID validation strict.
- Keep the external API clearly identified as an independent data source.
- Do not describe the estimate as an official YouTube count.
- Recheck the API response format and Like-control selectors.
- Ensure the cache is keyed by video ID.
- Update this document when endpoint or supported route behavior changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Late anchor/SPA and duplicate badge repair, visible estimate and API attribution, rate limits and response validation, GPL-3.0-only. |
| 1.0.0 | Initial documented version with video-ID validation, Return YouTube Dislike lookup, in-memory caching and Like-area indicator. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Return YouTube Dislike is an independent third-party service. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js)
- [Return YouTube Dislike](https://www.returnyoutubedislike.com/)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
