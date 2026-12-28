<div align="center">

# ✦ efem360 YouTube Wallpaper Creator

### Use a Local Image as Your YouTube Background

**A userscript that lets the user select a local JPEG image and apply it as a YouTube page background without uploading the image to a remote project server.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Wallpaper-Creator.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

efem360 YouTube Wallpaper Creator allows the user to choose an image from the local computer and use it as the background of YouTube pages.

The selected image is converted to a JPEG data URL and stored through the userscript manager's value storage API. The script does not upload the image to an efem360 server.

<a id="guide-features"></a>

## Main Features

- Opens a local file picker through a userscript menu command.
- Accepts JPEG data URLs in the current implementation.
- Applies the selected image as a fixed, cover-sized page background.
- Makes selected YouTube application containers transparent so the background can show through.
- Stores the image data through the userscript manager.
- Restores the stored wallpaper on supported page loads.
- Provides a way to replace or clear the current wallpaper.
- Enforces a maximum stored data length of 2,600,000 characters.
- Supports desktop and mobile YouTube web hosts.

## Image Format and Size

The current source validates the stored image using a JPEG data URL pattern:

`data:image/jpeg;base64,...`

The maximum accepted data length is 2,600,000 characters.

Other image MIME types are not accepted by the current validation rule. If a selected image is not converted to the expected JPEG data URL format, it will not be applied.

The practical image-size limit is determined by the data URL length, browser storage limits and the userscript manager's storage implementation.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts after document idle.
2. It reads the stored wallpaper data through the userscript manager API.
3. It validates the JPEG data URL and maximum length.
4. It creates or updates a dedicated style element.
5. The style sets the image as a fixed, centered, cover-sized page background.
6. Selected YouTube application containers are made transparent.
7. When the user selects a new image, the script stores and applies the new data.
8. The user can clear the stored image to return to the default page appearance.

## Installation and Use

1. Install and enable a userscript manager that supports the declared GM storage APIs.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Use the userscript menu command to select a local image.
6. Use the corresponding menu action to replace or clear the wallpaper.

[Install / open the userscript source](./efem360-YouTube-Wallpaper-Creator.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `GM.getValue`, `GM.setValue`, `GM.registerMenuCommand`, legacy GM storage equivalents |
| External API | None |
| Persistent storage | Userscript manager value storage |

## Storage and Privacy

- The selected image data is stored by the userscript manager.
- The script does not upload the image to a project-owned server.
- The script does not declare an external image-hosting service.
- The wallpaper remains local to the browser/userscript manager storage.
- Clearing the wallpaper removes the stored selection through the script's storage flow.

The image data is stored as a data URL. This can consume substantially more storage than the original compressed file size.

## Compatibility

The script targets desktop and mobile YouTube web hosts.

It depends on the userscript manager's storage API, browser file-input support, data URL handling and YouTube's current application container structure.

<a id="guide-limits"></a>

## Limitations

1. **JPEG validation:** The current implementation accepts JPEG data URLs.
2. **Storage size:** The data URL must remain under the configured maximum length.
3. **Local storage scope:** The image is stored in userscript manager storage, not synchronized through a project cloud service.
4. **Page styling:** YouTube may change application containers and background styles.
5. **Memory/storage use:** Large data URLs consume browser storage and memory.
6. **No remote upload:** The image is not uploaded to an external image host by this script.
7. **No automatic image conversion guarantee:** The selected file must reach the validation step in the expected JPEG data URL format.

<a id="guide-troubleshooting"></a>

## Troubleshooting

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

## Development and Maintenance

When updating this script:

- Keep the JPEG validation and maximum data length synchronized with documentation.
- Preserve the local-only image handling unless external upload is explicitly introduced.
- Review storage API compatibility across supported userscript managers.
- Recheck YouTube container transparency after interface changes.
- Avoid silently storing unsupported file types.
- Update this document when image format, size or storage behavior changes.

## Verification Status

This document reflects the current source metadata and implementation. It does not claim live testing with every image size, browser storage configuration or userscript manager.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented local-image wallpaper selection, storage and application behavior. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `GM_getValue/GM_setValue`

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

- [Userscript source](./efem360-YouTube-Wallpaper-Creator.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
