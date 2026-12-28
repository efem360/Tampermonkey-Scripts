<div align="center">

# ✦ efem360 Instagram Media Downloader

### In-Page Download Controls for Posts and Reels

**A browser userscript that adds download actions to supported Instagram posts and Reels by resolving media URLs from page data and visible media elements.**

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Version](https://img.shields.io/badge/Version-2.6.0?style=for-the-badge)](./efem360-Instagram-Media-Downloader.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [Technical Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

efem360 Instagram Media Downloader adds a download control to supported Instagram post action rows. On Reels pages, it can display a floating download control when it cannot attach an inline button to a suitable action row.

The script does not use a separate media-search website. It attempts to identify media URLs from Instagram's own embedded page data and JSON responses observed in the browser, then falls back to media elements already present in the page.

The current implementation focuses on photos and videos associated with posts and Reels. Although internal capture structures also record story and profile-picture URLs, this version does not expose user-facing download controls for those media types.

<a id="guide-features"></a>

## Main Features

- Adds a download button to supported post action bars.
- Adds a floating download button on Reels pages when an inline button cannot be attached.
- Reads embedded JSON data from page scripts during initialization.
- Observes JSON responses returned by page-context Fetch and XMLHttpRequest calls.
- Associates captured media URLs with post shortcodes.
- Selects the largest available video variant by pixel dimensions.
- Selects the largest available image candidate by pixel dimensions.
- Uses visible video and image elements as a fallback when captured data is unavailable.
- Uses Tampermonkey download support when available.
- Copies and opens the media URL when a download attempt fails.
- Prevents duplicate inline controls from being attached to the same action bar.

## Supported Media Resolution

The script attempts several resolution paths.

### Captured Post Data

The script walks JSON objects and looks for post records containing a shortcode and media information.

For videos, it examines `video_versions` and selects the candidate with the greatest width-by-height area.

For images, it examines `image_versions2.candidates` and selects the candidate with the greatest width-by-height area.

For carousel posts, it collects media URLs from the carousel items and associates the resulting list with the parent post shortcode. The current download action uses the first stored URL from that list.

### Story and Profile Data Capture

The source includes separate in-memory maps for story media and profile-picture URLs. These values can be captured when the corresponding data appears in observed responses.

This version does not provide a dedicated story downloader or profile-picture download button. Capturing a URL internally must not be interpreted as a user-facing feature.

### DOM Fallback

If no captured media URL is available for a post, the script checks the relevant DOM scope:

- A visible video with a sufficiently large rendered area and a non-blob `currentSrc`.
- A suitable image with a minimum natural width.
- The highest-width candidate from an image `srcset`, when available.
- The image's current source as a final fallback.

Blob URLs are excluded from the download/open flow.

## Download Behavior

When the user clicks a download button:

1. The script resolves the media associated with the post or Reels page.
2. It attempts to start a download using `GM_download`.
3. If the download API reports an error or timeout, the script copies the media URL and opens it in a new tab.
4. If no media URL can be resolved, the current page URL is copied instead.

The fallback does not guarantee that the browser will save the file automatically. Browser download settings, cross-origin restrictions, media availability, and the userscript manager all affect the final result.

## User Interface

### Inline Action-Row Button

The script searches supported post and dialog roots for an action bar containing a recognized Like icon. It then appends a compact download control to that action bar.

The control is designed to remain visually small and aligned with the existing action buttons.

### Reels Floating Button

On Reels routes, the script checks whether an inline action-row button could be attached. If not, it can add a fixed-position download button near the bottom-right corner of the viewport.

The floating button is removed when the page no longer matches the Reels route or when an inline control becomes available.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the JavaScript source file linked below.
3. Add it to the userscript manager and approve the requested permissions.
4. Reload Instagram.
5. Open a supported post or Reels page and use the download control.

[Install / open the userscript source](./efem360-Instagram-Media-Downloader.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `2.6.0` |
| Execution timing | `document-start` |
| Grants | `unsafeWindow`, `GM_openInTab`, `GM_download`, `GM_setClipboard` |
| Network allowlist | `instagram.com`, `cdninstagram.com`, `fbcdn.net` |
| Frame behavior | `@noframes` |
| External library | None declared |

<a id="guide-implementation"></a>

## Technical Architecture

### Page-Context Observation

The script obtains the page context through `unsafeWindow` and wraps the original Fetch and XMLHttpRequest methods.

The Fetch wrapper returns the original request promise to the page while separately cloning the response for JSON inspection. The XHR wrapper observes completed responses and attempts to parse JSON response text.

Only responses that appear to contain JSON objects or arrays are considered for media extraction.

### In-Memory Media Index

Captured URLs are stored in in-memory objects keyed by post shortcode or the relevant story/profile identifier.

These maps are not a persistent archive. They exist only for the current page execution and are rebuilt as page data is observed.

### Duplicate Control Prevention

A `WeakSet` tracks action bars that have already been processed. The script also checks for an existing download button before inserting another one.

A `MutationObserver` calls the attachment routine as Instagram adds or rebuilds page content.

## Permissions and External Communication

The userscript declares permissions for page-context access, download, opening tabs, and clipboard operations.

Its `@connect` entries allow the userscript manager to authorize requests to Instagram and the media CDN hostnames listed in the metadata. The source's observed-response approach does not require a separate project API.

Media URLs are obtained from Instagram page data or media elements. The browser then handles the download/open action.

## Privacy and Data Handling

- The script does not define a project account or cloud media library.
- Captured media URL maps are held in page memory.
- The script does not upload downloaded files to a project server.
- It does not load a remote JavaScript library.
- It uses Instagram's own page data and media URLs.
- A media URL may be copied to the clipboard when fallback handling is triggered.

The script's behavior does not replace Instagram's own data collection or the media host's access controls.

## Limitations and Compatibility

1. **DOM dependency:** Button placement depends on Instagram's current post roots, action-bar structure, and Like icon labels.
2. **Response dependency:** Media capture requires Instagram to expose recognizable JSON data in embedded scripts or observed responses.
3. **Carousel behavior:** The current action resolves the first captured carousel URL; it does not guarantee that it selects the currently visible slide.
4. **Story/profile controls:** Story and profile-picture URL capture does not mean dedicated download controls are available.
5. **Blob URLs:** Blob-based media URLs are excluded from the current download/open path.
6. **Reels fallback:** The floating button is used only when an inline action-row button cannot be attached.
7. **Download permissions:** The result depends on the userscript manager's download permission and browser settings.
8. **Website changes:** Instagram can change JSON structures, media fields, action-bar markup, and accessibility labels.
9. **No guaranteed resolution:** Media that has not loaded or is absent from observed responses may not be available to the script.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No download button appears**

- Confirm that the script is enabled on Instagram.
- Reload the page after installation.
- Check whether the current page contains a supported post or Reels action bar.
- Inspect whether Instagram changed the Like icon label or action-bar structure.

**The button appears but no file downloads**

- Check the userscript manager's download permission.
- Review browser download settings and blocked-download notifications.
- If the fallback runs, check the clipboard for the resolved media URL.
- Confirm that the media URL is still accessible.

**The wrong carousel item is downloaded**

The current implementation uses the first captured carousel URL. It does not promise to track the currently selected carousel slide.

## Development and Maintenance

When modifying the script:

- Keep the distinction between post, Reels, story, and profile-picture capture explicit.
- Do not document internal capture maps as public download features unless controls are implemented.
- Preserve the fallback order and explain changes to it.
- Verify that new response parsing does not consume or replace the page's original response.
- Recheck action-bar selectors after Instagram interface changes.
- Update the permission and network-host tables when metadata changes.

## Verification Status

This document describes the source implementation and its declared permissions. It does not claim that every Instagram media type, carousel, browser, or download configuration has been tested live.

## Version History

| Version | Notes |
|---|---|
| 2.6.0 | Current documented source version with post/Reels controls, embedded and response-data capture, DOM fallback, and download/open/clipboard fallback handling. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Instagram Medya İndirici` |
| Version | `2.6.0` |
| Matched URLs | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `unsafeWindow`<br>`GM_openInTab`<br>`GM_download`<br>`GM_setClipboard` |
| External connection permissions | `instagram.com`<br>`cdninstagram.com`<br>`fbcdn.net` |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Media_Downloader` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js` |

### Browser APIs Used in the Source

- `MutationObserver`
- `XMLHttpRequest`
- `unsafeWindow`
- `clipboard API`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

### DOM Integration Points

- `script`
- `div.x6s0dn4.x78zum5.x1a02dak, section, div`
- `svg`
- `div.x1a02dak`
- `video`
- `img`
- `header`
- `.ig_clean_dl`

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

External hosts authorized in metadata: `instagram.com`, `cdninstagram.com`, `fbcdn.net`.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./efem360-Instagram-Media-Downloader.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
