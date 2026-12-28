<div align="center">

# ✦ efem360 YouTube Viewer Mode

### Hide Creator-Entry Controls from the Viewer Interface

**A userscript that hides selected YouTube Studio, Upload and Create entry points and redirects direct visits to those creator routes to the YouTube home page.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Viewer-Mode.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube's interface can display creator-oriented entry points such as Studio, Upload and Create. Users who only want to browse and watch content may prefer to hide those controls.

efem360 YouTube Viewer Mode hides selected creator-entry links and redirects direct navigation to the `/studio`, `/upload` and `/create` routes to the YouTube home page.

This is an interface restriction applied in the browser. It does not remove creator permissions from the account or change the user's YouTube role.

<a id="guide-features"></a>

## Main Features

- Hides links whose destinations begin with `/studio`, `/upload` or `/create`.
- Checks selected aria-label, title and visible-text values for creator-related labels.
- Uses a CSS class to hide matching elements.
- Scans the initial page.
- Observes dynamically inserted elements with a MutationObserver.
- Redirects direct visits to supported creator routes to `/`.
- Requires no external API or persistent storage.

## Hidden Interface Elements

The source checks links and selected elements for:

- Studio routes.
- Upload routes.
- Create routes.
- Labels containing `create`, `oluştur`, `upload` or `video yükle`.

The text matching is broad enough that unrelated elements containing those terms may also be hidden.

## Direct Route Handling

When the current pathname begins with one of these route segments:

- `/studio`
- `/upload`
- `/create`

the script replaces the current location with the YouTube home route.

This redirect is performed in the browser. It does not delete Studio or upload functionality from YouTube.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts after document idle.
2. It injects a CSS class that hides elements marked by the script.
3. It scans the current page for matching links and labels.
4. Matching elements receive the hiding class.
5. A MutationObserver scans elements added later.
6. If the current path is a supported creator route, the script redirects to the home page.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Reload YouTube.

[Install / open the userscript source](./efem360-YouTube-Viewer-Mode.js)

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
- No network request is initiated.
- No user preference is stored.
- The script reads link destinations and selected page labels to hide matching elements.

## Compatibility

The userscript targets `www.youtube.com`.

It depends on YouTube's current link routes, aria-label/title attributes and visible text. The creator interface may change its wording or navigation structure.

<a id="guide-limits"></a>

## Limitations

1. **Text matching:** Broad keyword matching can hide unrelated elements containing the configured terms.
2. **Route scope:** Only the listed creator routes are redirected.
3. **DOM dependency:** YouTube may change link structures or labels.
4. **Browser-side only:** The script does not change account permissions or server-side access.
5. **No settings panel:** The current version does not expose an allowlist or per-control configuration.
6. **No persistent preferences:** No user settings are stored.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**Creator links remain visible**

- Confirm that the userscript is enabled.
- Reload YouTube.
- Check the link destination, aria-label, title and visible text.
- Inspect whether YouTube changed the creator navigation elements.

**An unrelated element is hidden**

The script uses broad text matching for selected creator-related words. Review the element's label and the source matching rule.

**Direct Studio navigation is not redirected**

Confirm that the current pathname begins with one of the supported route segments and that the page is on `www.youtube.com`.

## Development and Maintenance

When updating this script:

- Keep the route allow/deny logic explicit.
- Review broad text matching to avoid hiding unrelated interface elements.
- Recheck the creator link selectors after YouTube UI updates.
- Keep the redirect limited to the intended route prefixes.
- Update this document when route coverage or matching keywords change.

## Verification Status

This document reflects the current source metadata and behavior. It does not claim live testing across every YouTube account, locale or navigation state.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented viewer-mode filtering and creator-route redirect. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube İzleyici Modu` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Viewer_Mode` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: No fixed DOM selector was found.

### Storage, Network, and Dependencies

Literal storage keys: No literal-key storage call was found.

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

- [Userscript source](./efem360-YouTube-Viewer-Mode.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
