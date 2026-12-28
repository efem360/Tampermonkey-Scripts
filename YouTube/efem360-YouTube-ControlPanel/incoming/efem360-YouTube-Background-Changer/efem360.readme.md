<div align="center">

# ✦ efem360 YouTube Background Changer

**A CSS userscript that applies a fixed background image and dark/blue visual styling to supported YouTube pages.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Background-Changer.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Source copy](https://img.shields.io/badge/Status-Source%20copy-B45309?style=for-the-badge)](#guide-project)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Background Image Source](#chapter-implementation-1)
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

efem360 YouTube Background Changer modifies the visual appearance of YouTube by applying a fixed background image and a dark/blue color treatment to selected interface areas.

The current source uses a remotely hosted image from `i.hizliresim.com` and injects CSS rules for the page background, application surfaces, borders and accent colors.

This is a visual theme. It does not change YouTube playback, recommendations, account settings or content data.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Applies a fixed full-page background image.
- Uses a cover-style background layout.
- Applies dark surfaces to selected YouTube containers.
- Adds blue accent styling to selected interface elements.
- Uses CSS injection rather than modifying video or account data.
- Requires no userscript manager storage or configuration panel.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://youtube.com/*`, `*://*.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

This directory contains a standalone source copy. If you test it alongside Master Hub, disable the overlapping module.

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Background-Changer.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Compare the same YouTube page before and after enabling the stylesheet.
2. **Expected result.** Check the background, dark palette and player accent colors.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Background Image Source

The current source references an image hosted at:

`https://i.hizliresim.com/qp4gsji.png`

The image is not bundled into the userscript. The browser requests it from the external image host when the relevant background style is rendered.

If the image host removes or changes the file, the background may no longer appear.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript runs at document start.
2. It creates a style element.
3. It injects CSS for the page background and selected YouTube interface containers.
4. The browser loads the referenced image from the external host.
5. CSS applies the dark/blue styling to matching elements.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External image host | `i.hizliresim.com` |
| Persistent storage | None |
| License | GPL-3.0 |

<a id="chapter-implementation-4"></a>

### Source-Level Technical Reference

#### Userscript Metadata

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

### Privacy and External Requests

- The script does not collect account information.
- It does not send YouTube data to an efem360 server.
- The browser requests the background image from the external image host.
- The image host may receive the normal request metadata associated with loading an image.
- No user-selected image or account data is uploaded by the script.

The external image dependency is separate from YouTube and the efem360 repository.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets YouTube desktop web pages and depends on the current page containers and CSS behavior.

YouTube may change background surfaces, stacking contexts or class names. A style selector may stop matching after a site update.

<a id="chapter-limits-2"></a>

### Limitations

1. **External image dependency:** The background image is hosted outside the repository.
2. **No local image picker:** The current version uses a fixed image URL.
3. **CSS dependency:** YouTube can change the elements and classes targeted by the stylesheet.
4. **Contrast:** Dark backgrounds and blue accents may affect text or control contrast on some page areas.
5. **No settings panel:** The current version does not expose image or color controls.
6. **Visual only:** It does not change YouTube functionality or account state.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The background image is missing**

- Check whether the external image URL is still available.
- Inspect browser network errors for the image request.
- Confirm that the userscript is enabled and the page was reloaded.

**Some page areas retain the default background**

The CSS targets selected containers. YouTube may have introduced a new container or changed its classes.

**Text or controls are difficult to read**

Disable the userscript to restore the default YouTube styling. The current version does not provide contrast controls.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Compare the same YouTube page before and after enabling the stylesheet. Check the background, dark palette and player accent colors. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and CSS behavior. It does not claim permanent availability of the external image host or live testing across all YouTube layouts.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the external image destination documented.
- Prefer a repository-controlled or local asset if long-term availability is required.
- Scope CSS rules to the intended YouTube containers.
- Check contrast and focus visibility after style changes.
- Avoid global rules that obscure essential controls.
- Update this document when the image source or theme rules change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented fixed-background and dark/blue YouTube styling. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Background-Changer.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Background-Changer.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
