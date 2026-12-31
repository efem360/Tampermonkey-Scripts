<div align="center">

# ✦ efem360 Instagram Video Scrub Bar

**A video-control userscript for Instagram feed and Reels videos, adding a draggable timeline, time feedback, speed selection and keyboard seeking.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 2.1.12](https://img.shields.io/badge/Version-2.1.12-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360.readme.tr.md)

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
  - [Playback Controls](#chapter-implementation-1)
  - [Video Discovery and Lifecycle](#chapter-implementation-2)
  - [Interaction Handling](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Source-Level Technical Reference](#chapter-implementation-5)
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

Instagram's native video interface does not always provide the seeking precision or playback-speed controls users want across feed and Reels playback.

efem360 Instagram Video Scrub Bar attaches a custom control bar to eligible video containers. It provides a draggable timeline, current/total time feedback, buffered-progress indication, playback-rate selection, and keyboard seeking for the active video.

The script modifies the browser-side video controls. It does not download videos, change account settings, or send media to an external service.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Adds a custom seek bar below supported Instagram videos.
- Supports pointer-based seeking by dragging or clicking the timeline.
- Displays a time tooltip while seeking.
- Shows the buffered portion of the video separately from the played portion.
- Provides playback-rate choices: 0.5x, 0.75x, 1x, 1.25x, 1.5x and 2x.
- Uses the active video for keyboard seek actions.
- Seeks backward or forward by two seconds with the left and right arrow keys.
- Detects dynamically inserted video elements.
- Tracks Instagram's single-page navigation.
- Avoids binding the same video more than once.
- Uses animation-frame scheduling to update visual progress efficiently.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `unsafeWindow`, `GM_addStyle` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `2.1.12`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js). The **Raw** button there opens the same installation file. The Greasy Fork installation uses the release channel. The GitHub `greasyfork-stable` branch contains publication sources; the development branch is not the update channel. The manager handles updates according to its installation source.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a Reel, drag the timeline and select a playback speed.
2. **Expected result.** The video seeks and plays at the chosen speed.


---

The rate menu offers 0.5x, 0.75x, 1x, 1.25x, 1.5x and 2x. Arrow keys seek the active video by two seconds outside editable fields. Releasing the seek bar can resume a paused video. Rate preference is in-memory; the script may reapply it during video events. Disable the userscript and reload to remove its controls.

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Playback Controls

#### Timeline Seeking

The custom timeline represents the video's duration. Pointer interaction selects a target position and updates the video playback time.

The tooltip displays the target time and total duration while the user interacts with the timeline.

#### Buffered Progress

The bar distinguishes the portion of the video that has been buffered from the current playback position. This is a visual representation of the media element's available buffered ranges.

#### Playback Speed

The speed menu offers the following rates:

| Rate | Meaning |
|---|---|
| 0.5x | Half speed |
| 0.75x | Three-quarter speed |
| 1x | Normal speed |
| 1.25x | Slightly faster |
| 1.5x | Faster |
| 2x | Double speed |

The selected rate is applied to the relevant video element through its playback-rate property.

#### Keyboard Seeking

The script supports two-second seek steps for the active video:

| Key | Action |
|---|---|
| Left Arrow | Seek backward by two seconds |
| Right Arrow | Seek forward by two seconds |

Keyboard seeking is intended for use when a text-entry field is not focused, so normal text editing is not disrupted.

<a id="chapter-implementation-2"></a>

### Video Discovery and Lifecycle

Instagram dynamically creates and replaces video elements as users scroll and navigate.

The script uses several mechanisms to keep controls attached:

- A `MutationObserver` detects newly inserted DOM content.
- Video discovery scans eligible video elements.
- History/navigation hooks track single-page route changes.
- A periodic scan checks for videos that become available after the initial pass.
- A `WeakSet` prevents the same video element from being bound repeatedly.

The control bar is associated with the relevant video/container rather than being a separate global player.

<a id="chapter-implementation-3"></a>

### Interaction Handling

The script uses pointer interaction for the custom timeline and handles events in a way intended to prevent Instagram's native video controls from consuming the same interaction.

The active-video reference is used for keyboard seeking. When the page changes or a video is replaced, the script's discovery and binding logic must identify the current eligible element.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `2.1.12` |
| Execution timing | `document-start` |
| Grants | `unsafeWindow`, `GM_addStyle` |
| Frame behavior | `@noframes` |
| External API | None declared |
| Persistent user settings | None documented |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Instagram Sürükleme Çubuğu` |
| Version | `2.1.12` |
| Matched URLs | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `unsafeWindow`<br>`GM_addStyle` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Video_Scrub_Bar` |
| Update URL | Not declared; installation source manages updates |
| Download URL | Not declared; installation source manages updates |

#### Browser APIs Used in the Source

- `MutationObserver`
- `requestAnimationFrame`
- `setInterval`
- `setTimeout`
- `unsafeWindow`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

#### DOM Integration Points

- `article`
- `video`
- `.ib-yt-bar`
- `.ib-yt-host`
- `.ib-yt-rate-menu.open`

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

#### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

No additional `@connect` permission is declared. This alone does not make a claim about ordinary requests to the page's own origin.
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
| Cross-origin permission, `@connect` | not declared |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Permissions and Page Context

The script declares `unsafeWindow` for page-context access and `GM_addStyle` for stylesheet injection.

The page-context reference is used to coordinate with Instagram's browser-side environment, including navigation-related behavior and the script's duplicate-injection guard.

The script does not declare cross-origin request, download, clipboard, or userscript storage grants.

<a id="chapter-privacy-2"></a>

### Privacy and Data Handling

- No account registration or project backend is defined.
- No external translation, analytics, or media service is used.
- No video is uploaded by the userscript.
- No persistent preference store is declared.
- Playback controls operate on video elements already rendered by Instagram.

Instagram's own media delivery and data processing remain outside the scope of this userscript.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata matches the Instagram web domains and excludes frames. The source targets feed and Reels video experiences and their dynamically generated page elements.

The implementation depends on Instagram's current video containers, page routes, and DOM structure. Changes to those structures may affect where the control bar appears or whether a video is recognized.

<a id="chapter-limits-2"></a>

### Limitations

1. **DOM dependency:** Instagram can change video wrappers and element placement.
2. **Video availability:** A control can only be attached after an eligible video element is present.
3. **Playback restrictions:** The browser and media element determine whether a requested playback rate is accepted.
4. **Keyboard focus:** Seek shortcuts should not interfere with text inputs or editable controls.
5. **No persistent settings:** The current documentation does not describe a saved speed preference or configuration panel.
6. **Dynamic page behavior:** Route changes and lazy-loaded videos require the discovery logic to run successfully.
7. **No external playback engine:** The script controls Instagram's existing HTML video elements; it does not replace the player.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The control bar is missing**

- Confirm that the userscript is enabled on Instagram.
- Reload the page after installation.
- Check that the current page contains a video element.
- Try scrolling until the video has loaded.
- Inspect whether Instagram changed its video container structure.

**Seeking does not move the video**

- Confirm that the video has a valid duration.
- Check whether the video is still loading or has been replaced.
- Try the timeline after playback begins.

**Keyboard seeking does not work**

- Ensure that focus is not inside a text input, textarea, or editable element.
- Confirm that the intended video is the active video.
- Check whether another extension intercepts the same arrow keys.

**Playback speed does not change**

The available rates are applied to the browser's video element. Some media or browser states may constrain playback-rate changes.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a Reel, drag the timeline and select a playback speed. The video seeks and plays at the chosen speed. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The current publication candidate passed a JavaScript syntax check; fresh live-site or manager acceptance was not performed.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the source metadata and documented implementation. It does not claim live browser verification for every Instagram route, video type, or browser.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating the script:

- Preserve the distinction between played and buffered progress.
- Keep the speed options synchronized between source and documentation.
- Verify that a video receives only one control bar.
- Recheck pointer-event behavior against Instagram's native controls.
- Confirm that keyboard handling respects editable fields.
- Update route coverage and lifecycle documentation when navigation logic changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 2.1.12 | Release metadata, localized name and description, GPL-3.0-only identifier and stable publication channel; existing video-control behavior unchanged. |
| 2.1.11 | Current documented version with custom seeking, time/buffer display, six playback rates, keyboard seek steps and dynamic video discovery. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
