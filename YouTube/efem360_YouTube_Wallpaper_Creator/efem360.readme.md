<div align="center">

# ✦ efem360 YouTube Wallpaper Creator

**A userscript that lets the user select a local JPEG image and apply it as a YouTube page background without uploading the image to a remote project server.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Wallpaper-Creator.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [How It Works](#chapter-implementation-1)
  - [Metadata and Runtime](#chapter-implementation-2)
  - [Source-Level Technical Reference](#chapter-implementation-3)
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

efem360 YouTube Wallpaper Creator allows the user to choose an image from the local computer and use it as the background of YouTube pages.

The selected image is converted to a JPEG data URL and stored through the userscript manager's value storage API. The script does not upload the image to an efem360 server.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Opens a local file picker through a userscript menu command.
- Accepts JPEG data URLs in the current implementation.
- Applies the selected image as a fixed, cover-sized page background.
- Makes selected YouTube application containers transparent so the background can show through.
- Stores the image data through the userscript manager.
- Restores the stored wallpaper on supported page loads.
- Provides a way to replace or clear the current wallpaper.
- Enforces a maximum stored data length of 2,600,000 characters.
- Supports desktop and mobile YouTube web hosts.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `GM.getValue`, `GM.setValue`, `GM.registerMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Wallpaper-Creator.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Choose a local test image and apply it as wallpaper.
2. **Expected result.** Check the background and use the removal control to restore the default appearance.

<a id="chapter-usage-1"></a>

### Image Format and Size

The current source validates the stored image using a JPEG data URL pattern:

`data:image/jpeg;base64,...`

The maximum accepted data length is 2,600,000 characters.

Other image MIME types are not accepted by the current validation rule. If a selected image is not converted to the expected JPEG data URL format, it will not be applied.

The practical image-size limit is determined by the data URL length, browser storage limits and the userscript manager's storage implementation.

<a id="chapter-usage-2"></a>

### Installation and Use

1. Install and enable a userscript manager that supports the declared GM storage APIs.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Use the userscript menu command to select a local image.
6. Use the corresponding menu action to replace or clear the wallpaper.

[Install / open the userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js)


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### How It Works

1. The userscript starts after document idle.
2. It reads the stored wallpaper data through the userscript manager API.
3. It validates the JPEG data URL and maximum length.
4. It creates or updates a dedicated style element.
5. The style sets the image as a fixed, centered, cover-sized page background.
6. Selected YouTube application containers are made transparent.
7. When the user selects a new image, the script stores and applies the new data.
8. The user can clear the stored image to return to the default page appearance.

<a id="chapter-implementation-2"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `GM.getValue`, `GM.setValue`, `GM.registerMenuCommand`, legacy GM storage equivalents |
| External API | None |
| Persistent storage | Userscript manager value storage |

<a id="chapter-implementation-3"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Duvarkağıdı Oluştur` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM.getValue`<br>`GM.setValue`<br>`GM.registerMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Wallpaper_Creator` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js` |

#### Browser APIs and DOM Integration

APIs found in source: `GM_getValue/GM_setValue`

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

### Storage and Privacy

- The selected image data is stored by the userscript manager.
- The script does not upload the image to a project-owned server.
- The script does not declare an external image-hosting service.
- The wallpaper remains local to the browser/userscript manager storage.
- Clearing the wallpaper removes the stored selection through the script's storage flow.

The image data is stored as a data URL. This can consume substantially more storage than the original compressed file size.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets desktop and mobile YouTube web hosts.

It depends on the userscript manager's storage API, browser file-input support, data URL handling and YouTube's current application container structure.

<a id="chapter-limits-2"></a>

### Limitations

1. **JPEG validation:** The current implementation accepts JPEG data URLs.
2. **Storage size:** The data URL must remain under the configured maximum length.
3. **Local storage scope:** The image is stored in userscript manager storage, not synchronized through a project cloud service.
4. **Page styling:** YouTube may change application containers and background styles.
5. **Memory/storage use:** Large data URLs consume browser storage and memory.
6. **No remote upload:** The image is not uploaded to an external image host by this script.
7. **No automatic image conversion guarantee:** The selected file must reach the validation step in the expected JPEG data URL format.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The wallpaper does not appear**

- Confirm that the userscript is enabled.
- Check whether the selected image is JPEG.
- Confirm that the data URL is within the configured length limit.
- Reload YouTube after selecting the image.

**The image is rejected**

The current validation expects a JPEG base64 data URL. Other MIME types or oversized data URLs are not accepted.

**The background is hidden behind the page**

YouTube may have changed the application containers or their background styles. Review the current source selectors and the page DOM.

**The image disappears after browser data cleanup**

The image is stored through the userscript manager. Removing that manager's stored data can remove the saved wallpaper.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Choose a local test image and apply it as wallpaper. Check the background and use the removal control to restore the default appearance. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and implementation. It does not claim live testing with every image size, browser storage configuration or userscript manager.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the JPEG validation and maximum data length synchronized with documentation.
- Preserve the local-only image handling unless external upload is explicitly introduced.
- Review storage API compatibility across supported userscript managers.
- Recheck YouTube container transparency after interface changes.
- Avoid silently storing unsupported file types.
- Update this document when image format, size or storage behavior changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented local-image wallpaper selection, storage and application behavior. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Wallpaper-Creator.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Wallpaper-Creator.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
