<div align="center">

# ✦ efem360 YouTube Compact Watch Layout

**A CSS userscript that makes YouTube's desktop watch-page recommendation column more compact by reducing thumbnail dimensions and title typography.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Compact-Watch-Layout.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Layout Changes](#chapter-implementation-1)
  - [How It Works](#chapter-implementation-2)
  - [Metadata and Runtime](#chapter-implementation-3)
  - [Source-Level Technical Reference](#chapter-implementation-4)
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

The YouTube watch page places recommended videos in a side column. Depending on the current YouTube layout, thumbnails and titles in that column can occupy more space than desired.

efem360 YouTube Compact Watch Layout applies CSS adjustments to reduce the visual footprint of recommendation cards and make their titles more compact.

The script is a presentation-only modification. It does not change video playback, recommendations, watch history, account settings, or network requests.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Targets the desktop YouTube watch page.
- Reduces the displayed size of recommendation thumbnails.
- Adjusts recommendation title typography.
- Uses CSS overrides rather than changing video data.
- Applies styles when the userscript starts.
- Requires no settings panel or user configuration.
- Does not store persistent preferences.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Compact-Watch-Layout.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Compare the recommendations column on the same watch page at the same width.
2. **Expected result.** Supported thumbnails and titles take up less space.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Layout Changes

The source applies compact typography to YouTube's newer lockup metadata title structure.

The title rule sets:

- Font size: `1.3rem`
- Line height: `1.4em`

Additional stylesheet rules reduce the dimensions of recommendation thumbnails and their surrounding layout.

The exact visual result depends on YouTube's current recommendation renderer and the available viewport width.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript starts after the page reaches the configured document-idle stage.
2. It creates a style element.
3. It inserts CSS rules targeting recommendation thumbnails and title elements.
4. The browser applies those rules to matching elements.

The script does not need to fetch data or observe video playback.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-4"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Kompakt İzleme Görünümü` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Compact_Watch_Layout` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js` |

#### Browser APIs and DOM Integration

APIs found in source: `setInterval`

Example DOM selectors: No fixed selector found.

#### Storage, Network, and Dependencies

Literal storage keys: No literal-key storage call found.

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

### Privacy and Data Handling

- No account information is collected.
- No external service is contacted.
- No network request is initiated by the script.
- No preference or browsing history is stored.
- The script only injects CSS into the matching YouTube page.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript matches `www.youtube.com` and is designed for the desktop watch-page recommendation sidebar.

Its selectors depend on YouTube's current thumbnail and lockup metadata structures. Mobile YouTube and embedded player pages are not declared as supported matches.

<a id="chapter-limits-2"></a>

### Limitations

1. **Watch-page scope:** The intended target is the desktop watch page, not every YouTube surface.
2. **Selector dependency:** YouTube can rename or replace recommendation renderer classes.
3. **Viewport variation:** The compact layout may look different at narrow widths.
4. **Visual-only behavior:** It does not change which videos YouTube recommends.
5. **No configuration:** The current version does not expose adjustable thumbnail or font-size controls.
6. **No persistent settings:** No user-selected layout preference is stored.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The sidebar looks unchanged**

- Confirm that the script is enabled.
- Reload the watch page.
- Check that the current page uses the targeted recommendation layout.
- Inspect whether YouTube changed the thumbnail or title class names.

**Only titles or thumbnails change**

The stylesheet targets separate layout elements. A YouTube update may affect one selector while leaving another intact.

**The layout is too compact**

Disable the userscript to restore YouTube's default styling. The current version has no per-element settings.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Compare the recommendations column on the same watch page at the same width. Supported thumbnails and titles take up less space. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and CSS behavior. It does not claim live testing across every YouTube layout or screen size.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating the stylesheet:

- Keep thumbnail and title rules scoped to the recommendation sidebar.
- Avoid broad selectors that alter the main video player or unrelated page cards.
- Verify typography against YouTube's current lockup renderer.
- Recheck the result at common desktop viewport widths.
- Update this document when the selectors or visual values change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented compact watch-page sidebar styling. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Compact-Watch-Layout.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Compact-Watch-Layout.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
