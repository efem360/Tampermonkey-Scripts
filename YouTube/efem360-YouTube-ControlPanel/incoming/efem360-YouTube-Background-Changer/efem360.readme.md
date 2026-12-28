<div align="center">

# ✦ efem360 YouTube Background Changer

### Apply a Custom Dark Background and Blue Accent Styling

**A CSS userscript that applies a fixed background image and dark/blue visual styling to supported YouTube pages.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Background-Changer.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

efem360 YouTube Background Changer modifies the visual appearance of YouTube by applying a fixed background image and a dark/blue color treatment to selected interface areas.

The current source uses a remotely hosted image from `i.hizliresim.com` and injects CSS rules for the page background, application surfaces, borders and accent colors.

This is a visual theme. It does not change YouTube playback, recommendations, account settings or content data.

<a id="guide-features"></a>

## Main Features

- Applies a fixed full-page background image.
- Uses a cover-style background layout.
- Applies dark surfaces to selected YouTube containers.
- Adds blue accent styling to selected interface elements.
- Uses CSS injection rather than modifying video or account data.
- Requires no userscript manager storage or configuration panel.

## Background Image Source

The current source references an image hosted at:

`https://i.hizliresim.com/qp4gsji.png`

The image is not bundled into the userscript. The browser requests it from the external image host when the relevant background style is rendered.

If the image host removes or changes the file, the background may no longer appear.

<a id="guide-implementation"></a>

## How It Works

1. The userscript runs at document start.
2. It creates a style element.
3. It injects CSS for the page background and selected YouTube interface containers.
4. The browser loads the referenced image from the external host.
5. CSS applies the dark/blue styling to matching elements.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Reload the page.

[Install / open the userscript source](./efem360-YouTube-Background-Changer.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External image host | `i.hizliresim.com` |
| Persistent storage | None |
| License | GPL-3.0 |

## Privacy and External Requests

- The script does not collect account information.
- It does not send YouTube data to an efem360 server.
- The browser requests the background image from the external image host.
- The image host may receive the normal request metadata associated with loading an image.
- No user-selected image or account data is uploaded by the script.

The external image dependency is separate from YouTube and the efem360 repository.

## Compatibility

The script targets YouTube desktop web pages and depends on the current page containers and CSS behavior.

YouTube may change background surfaces, stacking contexts or class names. A style selector may stop matching after a site update.

<a id="guide-limits"></a>

## Limitations

1. **External image dependency:** The background image is hosted outside the repository.
2. **No local image picker:** The current version uses a fixed image URL.
3. **CSS dependency:** YouTube can change the elements and classes targeted by the stylesheet.
4. **Contrast:** Dark backgrounds and blue accents may affect text or control contrast on some page areas.
5. **No settings panel:** The current version does not expose image or color controls.
6. **Visual only:** It does not change YouTube functionality or account state.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The background image is missing**

- Check whether the external image URL is still available.
- Inspect browser network errors for the image request.
- Confirm that the userscript is enabled and the page was reloaded.

**Some page areas retain the default background**

The CSS targets selected containers. YouTube may have introduced a new container or changed its classes.

**Text or controls are difficult to read**

Disable the userscript to restore the default YouTube styling. The current version does not provide contrast controls.

## Development and Maintenance

When updating this script:

- Keep the external image destination documented.
- Prefer a repository-controlled or local asset if long-term availability is required.
- Scope CSS rules to the intended YouTube containers.
- Check contrast and focus visibility after style changes.
- Avoid global rules that obscure essential controls.
- Update this document when the image source or theme rules change.

## Verification Status

This document reflects the current source metadata and CSS behavior. It does not claim permanent availability of the external image host or live testing across all YouTube layouts.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented fixed-background and dark/blue YouTube styling. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Youtube Arka Planı Değiştir` |
| Version | `1.0.0` |
| Matched URLs | `*://youtube.com/*`<br>`*://*.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js` |

### Browser APIs and DOM Integration

APIs found in the source: No additional API pattern found.

Example DOM selectors found in the source: No fixed DOM selector was found.

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

### Storage, Network, and Dependencies

Literal storage keys found in the source: No persistent storage call with a literal key was found.

No additional `@connect` permission is declared.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the script on a matching page and inspect initialization.
2. Verify the primary feature against its target page element.
3. If DOM observation is used, check behavior after dynamic content and SPA navigation.
4. If storage is used, verify that settings persist after a page reload.
5. If an external host or dependency is declared, verify its availability separately.
6. Confirm that the script does not run on excluded URLs.
7. Re-check metadata and selectors after target-site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./efem360-YouTube-Background-Changer.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
