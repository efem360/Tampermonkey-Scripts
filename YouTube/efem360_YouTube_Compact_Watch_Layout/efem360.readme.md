<div align="center">

# ✦ efem360 YouTube Compact Watch Layout

### Reduce the Recommendation Sidebar Footprint

**A CSS userscript that makes YouTube's desktop watch-page recommendation column more compact by reducing thumbnail dimensions and title typography.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Compact-Watch-Layout.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

The YouTube watch page places recommended videos in a side column. Depending on the current YouTube layout, thumbnails and titles in that column can occupy more space than desired.

efem360 YouTube Compact Watch Layout applies CSS adjustments to reduce the visual footprint of recommendation cards and make their titles more compact.

The script is a presentation-only modification. It does not change video playback, recommendations, watch history, account settings, or network requests.

<a id="guide-features"></a>

## Main Features

- Targets the desktop YouTube watch page.
- Reduces the displayed size of recommendation thumbnails.
- Adjusts recommendation title typography.
- Uses CSS overrides rather than changing video data.
- Applies styles when the userscript starts.
- Requires no settings panel or user configuration.
- Does not store persistent preferences.

## Layout Changes

The source applies compact typography to YouTube's newer lockup metadata title structure.

The title rule sets:

- Font size: `1.3rem`
- Line height: `1.4em`

Additional stylesheet rules reduce the dimensions of recommendation thumbnails and their surrounding layout.

The exact visual result depends on YouTube's current recommendation renderer and the available viewport width.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts after the page reaches the configured document-idle stage.
2. It creates a style element.
3. It inserts CSS rules targeting recommendation thumbnails and title elements.
4. The browser applies those rules to matching elements.

The script does not need to fetch data or observe video playback.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add it to the manager.
4. Enable it on YouTube.
5. Open a video watch page.

[Install / open the userscript source](./efem360-YouTube-Compact-Watch-Layout.js)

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
- No preference or browsing history is stored.
- The script only injects CSS into the matching YouTube page.

## Compatibility

The userscript matches `www.youtube.com` and is designed for the desktop watch-page recommendation sidebar.

Its selectors depend on YouTube's current thumbnail and lockup metadata structures. Mobile YouTube and embedded player pages are not declared as supported matches.

<a id="guide-limits"></a>

## Limitations

1. **Watch-page scope:** The intended target is the desktop watch page, not every YouTube surface.
2. **Selector dependency:** YouTube can rename or replace recommendation renderer classes.
3. **Viewport variation:** The compact layout may look different at narrow widths.
4. **Visual-only behavior:** It does not change which videos YouTube recommends.
5. **No configuration:** The current version does not expose adjustable thumbnail or font-size controls.
6. **No persistent settings:** No user-selected layout preference is stored.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The sidebar looks unchanged**

- Confirm that the script is enabled.
- Reload the watch page.
- Check that the current page uses the targeted recommendation layout.
- Inspect whether YouTube changed the thumbnail or title class names.

**Only titles or thumbnails change**

The stylesheet targets separate layout elements. A YouTube update may affect one selector while leaving another intact.

**The layout is too compact**

Disable the userscript to restore YouTube's default styling. The current version has no per-element settings.

## Development and Maintenance

When updating the stylesheet:

- Keep thumbnail and title rules scoped to the recommendation sidebar.
- Avoid broad selectors that alter the main video player or unrelated page cards.
- Verify typography against YouTube's current lockup renderer.
- Recheck the result at common desktop viewport widths.
- Update this document when the selectors or visual values change.

## Verification Status

This document reflects the current source metadata and CSS behavior. It does not claim live testing across every YouTube layout or screen size.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented compact watch-page sidebar styling. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `setInterval`

Example DOM selectors: No fixed selector found.

### Storage, Network, and Dependencies

Literal storage keys: No literal-key storage call found.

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

- [Userscript source](./efem360-YouTube-Compact-Watch-Layout.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
