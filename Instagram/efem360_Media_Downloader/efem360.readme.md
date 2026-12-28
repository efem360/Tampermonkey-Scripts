<div align="center">

# ✦ efem360 Instagram Media Downloader

**A browser userscript that adds download actions to supported Instagram posts and Reels by resolving media URLs from page data and visible media elements.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 2.6.0](https://img.shields.io/badge/Version-2.6.0-2563EB?style=for-the-badge)](./efem360-Instagram-Media-Downloader.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Supported Media Resolution](#chapter-implementation-1)
  - [Download Behavior](#chapter-implementation-2)
  - [User Interface](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Technical Architecture](#chapter-implementation-5)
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

efem360 Instagram Media Downloader adds a download control to supported Instagram post action rows. On Reels pages, it can display a floating download control when it cannot attach an inline button to a suitable action row.

The script does not use a separate media-search website. It attempts to identify media URLs from Instagram's own embedded page data and JSON responses observed in the browser, then falls back to media elements already present in the page.

The current implementation focuses on photos and videos associated with posts and Reels. Although internal capture structures also record story and profile-picture URLs, this version does not expose user-facing download controls for those media types.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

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


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `unsafeWindow`, `GM_openInTab`, `GM_download`, `GM_setClipboard` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `2.6.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-Instagram-Media-Downloader.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Download a photo or video that you have permission to save.
2. **Expected result.** The saved file matches the selected item.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Supported Media Resolution

The script attempts several resolution paths.

#### Captured Post Data

The script walks JSON objects and looks for post records containing a shortcode and media information.

For videos, it examines `video_versions` and selects the candidate with the greatest width-by-height area.

For images, it examines `image_versions2.candidates` and selects the candidate with the greatest width-by-height area.

For carousel posts, it collects media URLs from the carousel items and associates the resulting list with the parent post shortcode. The current download action uses the first stored URL from that list.

#### Story and Profile Data Capture

The source includes separate in-memory maps for story media and profile-picture URLs. These values can be captured when the corresponding data appears in observed responses.

This version does not provide a dedicated story downloader or profile-picture download button. Capturing a URL internally must not be interpreted as a user-facing feature.

#### DOM Fallback

If no captured media URL is available for a post, the script checks the relevant DOM scope:

- A visible video with a sufficiently large rendered area and a non-blob `currentSrc`.
- A suitable image with a minimum natural width.
- The highest-width candidate from an image `srcset`, when available.
- The image's current source as a final fallback.

Blob URLs are excluded from the download/open flow.

<a id="chapter-implementation-2"></a>

### Download Behavior

When the user clicks a download button:

1. The script resolves the media associated with the post or Reels page.
2. It attempts to start a download using `GM_download`.
3. If the download API reports an error or timeout, the script copies the media URL and opens it in a new tab.
4. If no media URL can be resolved, the current page URL is copied instead.

The fallback does not guarantee that the browser will save the file automatically. Browser download settings, cross-origin restrictions, media availability, and the userscript manager all affect the final result.

<a id="chapter-implementation-3"></a>

### User Interface

#### Inline Action-Row Button

The script searches supported post and dialog roots for an action bar containing a recognized Like icon. It then appends a compact download control to that action bar.

The control is designed to remain visually small and aligned with the existing action buttons.

#### Reels Floating Button

On Reels routes, the script checks whether an inline action-row button could be attached. If not, it can add a fixed-position download button near the bottom-right corner of the viewport.

The floating button is removed when the page no longer matches the Reels route or when an inline control becomes available.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `2.6.0` |
| Execution timing | `document-start` |
| Grants | `unsafeWindow`, `GM_openInTab`, `GM_download`, `GM_setClipboard` |
| Network allowlist | `instagram.com`, `cdninstagram.com`, `fbcdn.net` |
| Frame behavior | `@noframes` |
| External library | None declared |

<a id="chapter-implementation-5"></a>

### Technical Architecture

#### Page-Context Observation

The script obtains the page context through `unsafeWindow` and wraps the original Fetch and XMLHttpRequest methods.

The Fetch wrapper returns the original request promise to the page while separately cloning the response for JSON inspection. The XHR wrapper observes completed responses and attempts to parse JSON response text.

Only responses that appear to contain JSON objects or arrays are considered for media extraction.

#### In-Memory Media Index

Captured URLs are stored in in-memory objects keyed by post shortcode or the relevant story/profile identifier.

These maps are not a persistent archive. They exist only for the current page execution and are rebuilt as page data is observed.

#### Duplicate Control Prevention

A `WeakSet` tracks action bars that have already been processed. The script also checks for an existing download button before inserting another one.

A `MutationObserver` calls the attachment routine as Instagram adds or rebuilds page content.

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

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

#### Browser APIs Used in the Source

- `MutationObserver`
- `XMLHttpRequest`
- `unsafeWindow`
- `clipboard API`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

#### DOM Integration Points

- `script`
- `div.x6s0dn4.x78zum5.x1a02dak, section, div`
- `svg`
- `div.x1a02dak`
- `video`
- `img`
- `header`
- `.ig_clean_dl`

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

#### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

External hosts authorized in metadata: `instagram.com`, `cdninstagram.com`, `fbcdn.net`.
No `@require` dependency is declared in metadata.

#### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | `instagram.com`, `cdninstagram.com`, `fbcdn.net` |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Permissions and External Communication

The userscript declares permissions for page-context access, download, opening tabs, and clipboard operations.

Its `@connect` entries allow the userscript manager to authorize requests to Instagram and the media CDN hostnames listed in the metadata. The source's observed-response approach does not require a separate project API.

Media URLs are obtained from Instagram page data or media elements. The browser then handles the download/open action.

<a id="chapter-privacy-2"></a>

### Privacy and Data Handling

- The script does not define a project account or cloud media library.
- Captured media URL maps are held in page memory.
- The script does not upload downloaded files to a project server.
- It does not load a remote JavaScript library.
- It uses Instagram's own page data and media URLs.
- A media URL may be copied to the clipboard when fallback handling is triggered.

The script's behavior does not replace Instagram's own data collection or the media host's access controls.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Limitations and Compatibility

1. **DOM dependency:** Button placement depends on Instagram's current post roots, action-bar structure, and Like icon labels.
2. **Response dependency:** Media capture requires Instagram to expose recognizable JSON data in embedded scripts or observed responses.
3. **Carousel behavior:** The current action resolves the first captured carousel URL; it does not guarantee that it selects the currently visible slide.
4. **Story/profile controls:** Story and profile-picture URL capture does not mean dedicated download controls are available.
5. **Blob URLs:** Blob-based media URLs are excluded from the current download/open path.
6. **Reels fallback:** The floating button is used only when an inline action-row button cannot be attached.
7. **Download permissions:** The result depends on the userscript manager's download permission and browser settings.
8. **Website changes:** Instagram can change JSON structures, media fields, action-bar markup, and accessibility labels.
9. **No guaranteed resolution:** Media that has not loaded or is absent from observed responses may not be available to the script.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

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


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Download a photo or video that you have permission to save. The saved file matches the selected item. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document describes the source implementation and its declared permissions. It does not claim that every Instagram media type, carousel, browser, or download configuration has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When modifying the script:

- Keep the distinction between post, Reels, story, and profile-picture capture explicit.
- Do not document internal capture maps as public download features unless controls are implemented.
- Preserve the fallback order and explain changes to it.
- Verify that new response parsing does not consume or replace the page's original response.
- Recheck action-bar selectors after Instagram interface changes.
- Update the permission and network-host tables when metadata changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 2.6.0 | Current documented source version with post/Reels controls, embedded and response-data capture, DOM fallback, and download/open/clipboard fallback handling. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-Instagram-Media-Downloader.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-Instagram-Media-Downloader.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
