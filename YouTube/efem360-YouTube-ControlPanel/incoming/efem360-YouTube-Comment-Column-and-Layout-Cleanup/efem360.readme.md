<div align="center">

# ✦ efem360 YouTube Comment Column and Layout Cleanup

**A desktop watch-page userscript that repositions the comments area between the video column and recommendations while hiding selected promotional and auxiliary interface elements.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Source copy](https://img.shields.io/badge/Status-Source%20copy-B45309?style=for-the-badge)](#guide-project)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Layout Dimensions](#chapter-implementation-1)
  - [Page Areas](#chapter-implementation-2)
  - [How It Works](#chapter-implementation-3)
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

On YouTube's desktop watch page, comments are normally placed below the primary video content. This can require substantial scrolling when the viewer wants to read comments while keeping the video and recommendations in view.

efem360 YouTube Comment Column and Layout Cleanup changes the desktop watch-page layout so the comments area can appear in the space between the main video column and the recommendation column.

The stylesheet also hides selected promotional, card-tip, community-post and recommendation-filter elements to reduce visual clutter.

<a id="chapter-project-2"></a>

### Archived Source Copy

This directory preserves a copy of the Comment Column and Layout Cleanup userscript inside the YouTube ControlPanel source collection. The standalone project folder remains the primary location for the independently maintained script. This copy is retained for source comparison and ControlPanel integration work.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Repositions the comments area into a dedicated column beside the video.
- Keeps the main video and recommendation column as separate layout areas.
- Defines a 380px comment-column width.
- Defines a 350px right-column width.
- Uses 24px column spacing.
- Applies the multi-column layout at viewport widths of at least 830px.
- Hides selected promotions and auxiliary card elements.
- Hides selected community-post and recommendation-filter elements.
- Uses CSS layout rules rather than modifying video or comment data.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://www.youtube.com/*`, `*://*.www.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

This directory contains a standalone source copy. If you test it alongside Master Hub, disable the overlapping module.

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a video with comments in a wide window, then narrow it.
2. **Expected result.** Check comment placement and whether recommendations and the player remain accessible.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Layout Dimensions

The source defines these CSS custom properties:

| Property | Value |
|---|---|
| `--comment-column-width` | `380px` |
| `--right-column-width` | `350px` |
| `--column-spacing` | `24px` |
| Layout breakpoint | `830px` |

Below the configured breakpoint, the desktop multi-column rules are not applied in the same way. The result depends on YouTube's responsive layout.

<a id="chapter-implementation-2"></a>

### Page Areas

#### Primary Video Column

The primary column retains the video player and its related metadata. The stylesheet adjusts the width constraints so the main content can fit beside the comment and recommendation areas.

#### Comment Column

The comments container is repositioned into the additional column. This is intended to let the viewer read comments without moving the comments section below the entire video area.

#### Recommendation Column

The right-side recommendation area retains a separate width constraint. Its width and spacing are coordinated with the comment column.

#### Interface Cleanup

The stylesheet hides selected promotional and auxiliary elements, including targeted card tips and community-post areas. The exact set is defined by the current CSS selectors.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript starts at `document-start`.
2. It defines CSS custom properties for the column widths and spacing.
3. It adjusts the watch-page primary and below-player layout containers.
4. It applies multi-column rules at the configured viewport breakpoint.
5. It repositions the comments area and hides selected interface elements through CSS.

The script does not fetch comments, rewrite comment text, or change recommendation data.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `www.youtube.com` and matching subdomain pattern |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |
| License | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Yorum Sütunu ve Temizlik Düzeni` |
| Version | `1.0.0` |
| Matched URLs | `*://www.youtube.com/*`<br>`*://*.www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` |

#### Browser APIs and DOM Integration

APIs found in the source: No additional API pattern found.

Example DOM selectors found in the source: No fixed DOM selector was found.

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

#### Storage, Network, and Dependencies

Literal storage keys found in the source: No persistent storage call with a literal key was found.

No additional `@connect` permission is declared.
No `@require` dependency is declared in metadata.

#### Manual Verification and Maintenance

1. Enable the script on a matching page and inspect initialization.
2. Verify the primary feature against its target page element.
3. If DOM observation is used, check behavior after dynamic content and SPA navigation.
4. If storage is used, verify that settings persist after a page reload.
5. If an external host or dependency is declared, verify its availability separately.
6. Confirm that the script does not run on excluded URLs.
7. Re-check metadata and selectors after target-site updates.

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

### Privacy and Data Handling

- No account information is collected.
- No comment or recommendation data is transmitted.
- No external service is contacted.
- No network request is initiated by the stylesheet.
- The script changes the presentation and placement of existing page elements.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript is designed for YouTube's desktop watch page. Its multi-column layout is intended for viewport widths of at least 830px.

It depends on YouTube's current `#columns`, `#primary`, `#below`, comments and recommendation structures. Mobile layouts and embedded players are not the target of this stylesheet.

<a id="chapter-limits-2"></a>

### Limitations

1. **Desktop layout:** The intended multi-column experience is for desktop watch pages.
2. **Breakpoint:** The main column rules apply from 830px.
3. **DOM dependency:** YouTube may change the watch-page containers.
4. **CSS interaction:** Other extensions or custom styles may override the same layout properties.
5. **Responsive behavior:** Narrow windows may not have enough width for all columns.
6. **Visual-only:** The script does not change comment or recommendation data.
7. **Hidden content:** Some promotional or community elements are hidden rather than removed from YouTube.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**Comments remain below the video**

- Confirm that the userscript is enabled.
- Reload the watch page.
- Check whether the viewport is at least 830px wide.
- Inspect whether YouTube changed the comments container or watch-page column IDs.

**Columns overlap**

The layout depends on the available viewport width and the configured 380px/350px column dimensions. Other custom styles may also affect the result.

**Promotional elements remain visible**

The cleanup applies only to elements matched by the current CSS selectors. A new YouTube renderer may require an additional selector.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a video with comments in a wide window, then narrow it. Check comment placement and whether recommendations and the player remain accessible. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current CSS source and metadata. It does not claim live testing across every viewport size, browser or YouTube watch-page variant.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this stylesheet:

- Keep the three width/spacing variables synchronized with the layout rules.
- Preserve the minimum viewport breakpoint unless the layout is redesigned.
- Avoid hiding essential player controls or accessibility elements.
- Recheck the comments container placement after YouTube watch-page changes.
- Update the list of hidden interface elements when selectors change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented desktop comment-column layout and selected interface cleanup. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. See the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
