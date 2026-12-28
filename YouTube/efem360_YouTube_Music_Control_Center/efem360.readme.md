<div align="center">

# ✦ efem360 YouTube Music Control Center

**A YouTube Music userscript that brings playback options, themes, anti-auto-pause behavior, ad skipping, a five-band equalizer, single-track repeat and local Opus caching into one floating panel.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Music-Control-Center.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Control Panel Areas](#chapter-implementation-1)
  - [Runtime and Duplicate Initialization](#chapter-implementation-2)
  - [Metadata and Runtime](#chapter-implementation-3)
  - [Storage and Performance Considerations](#chapter-implementation-4)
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

YouTube Music exposes playback, repeat, sound and appearance controls across different parts of its interface. Some additional behaviors, such as a multi-band equalizer or local audio caching, are not presented as one unified control surface.

efem360 YouTube Music Control Center adds a floating panel that groups these options in one place. The current source includes theme selection, anti-auto-pause behavior, ad skipping, a five-band equalizer, single-track repeat and Opus/IndexedDB caching.

This userscript modifies the browser-side YouTube Music experience. It does not replace YouTube Music's account, subscription or streaming service.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Floating control panel on YouTube Music.
- Multiple visual theme options.
- Anti-auto-pause behavior.
- Ad-skipping logic for supported player states.
- Five-band audio equalizer.
- Continuous single-track repeat.
- Opus audio data caching through IndexedDB.
- Persistent settings through localStorage.
- Page/player observation for YouTube Music's dynamic interface.
- Runtime guard to prevent duplicate initialization during SPA navigation.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://music.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Music-Control-Center.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.

<a id="chapter-installation-1"></a>

### Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Open YouTube Music.
5. Open the floating control panel and configure the available features.

[Install / open the userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Start a track and adjust a setting from the floating Music panel.
2. **Expected result.** Compare the displayed setting with playback and check again after changing tracks.

<a id="chapter-usage-1"></a>

### Settings and Persistence

The script stores configuration in browser localStorage using keys with the `ytm-pro4-` prefix.

Stored values may include boolean settings, numeric values and serialized objects depending on the setting type.

The Opus cache is separate from configuration storage and uses IndexedDB.

Clearing localStorage or IndexedDB data for YouTube Music can reset preferences or remove cached audio data.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Control Panel Areas

#### Themes

The panel provides theme choices for the YouTube Music interface. The selected theme is applied through page styles.

Theme availability and exact appearance depend on the current stylesheet and YouTube Music's DOM structure.

#### Anti-Auto-Pause

The script includes logic intended to prevent supported automatic pause behavior.

This behavior depends on the current player lifecycle and YouTube Music's internal state. It cannot guarantee uninterrupted playback in every account, browser or network condition.

#### Ad Skipping

The source includes logic to skip supported advertisement playback states.

This is not an ad-blocking network filter. It operates against the player behavior recognized by the current source and may stop working if YouTube Music changes its ad/player implementation.

#### Five-Band Equalizer

The panel exposes a five-band equalizer for audio adjustment.

The equalizer operates on the playback audio path available to the page. Audio processing support and results can vary by browser and by YouTube Music player changes.

#### Single-Track Repeat

The single-track repeat feature is intended to keep the current track playing again after it reaches the end, rather than advancing to the next track.

It depends on the current track/player state and the site's playback event behavior.

#### Opus / IndexedDB Cache

The source includes local caching of Opus audio chunks using IndexedDB.

The cache is stored in the browser's local site storage area. It can consume disk space and may be removed by browser site-data cleanup. It is not a cloud backup and is not synchronized between devices.

<a id="chapter-implementation-2"></a>

### Runtime and Duplicate Initialization

The userscript runs at `document-start` and is injected into the page context.

YouTube Music is a single-page application and may re-evaluate userscript code or rebuild its interface during navigation. The source defines a runtime key on `window` to prevent duplicate panel/listener initialization in the same page context.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://music.youtube.com/*` |
| Userscript version | `1.0.0` |
| Internal runtime label | `YTM Pro v7.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| Injection context | Page |
| Configuration storage | `localStorage` |
| Audio cache | IndexedDB |
| License | GPL-3.0 |

The userscript declares no GM API grants in its current metadata. It uses browser page APIs and local storage mechanisms.

<a id="chapter-implementation-4"></a>

### Storage and Performance Considerations

The Opus cache can consume significant local disk space depending on the amount of audio data cached.

IndexedDB storage limits vary by browser and available disk space. The browser may evict site data under storage pressure or when the user clears website data.

Audio processing through an equalizer may also use additional CPU resources.

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Music Kontrol Merkezi` |
| Version | `1.0.0` |
| Matched URLs | `https://music.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | `page` |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Music_Control_Center` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `XMLHttpRequest`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `localStorage/sessionStorage`, `indexedDB`

Example DOM selectors: `ytmusic-player-bar`, `ytmusic-player-bar ytmusic-repeat-button-renderer`, `ytmusic-repeat-button-renderer`, `video`, `#player`, `#movie_player`, `ytmusic-you-there-renderer`, `yt-button-shape button, tp-yt-paper-button, button`

#### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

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

- Preferences are stored in YouTube Music's local browser storage.
- Opus audio chunks are cached in local IndexedDB.
- The source does not define an efem360 cloud account or remote cache.
- The cache is local to the browser profile and is not synchronized automatically.
- The script operates on the YouTube Music page and its playback pipeline.

The userscript interacts with YouTube Music's own streaming and advertisement behavior. YouTube's own network requests and data processing remain governed by YouTube/Google policies.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets `music.youtube.com` only.

It depends on YouTube Music's current player internals, audio pipeline, advertisement states, DOM structure, localStorage and IndexedDB behavior.

Changes to player internals can affect the equalizer, Opus caching, ad skipping and anti-auto-pause features independently.

<a id="chapter-limits-2"></a>

### Limitations

1. **Platform-specific:** The script is for YouTube Music, not the standard YouTube watch page.
2. **Internal API dependency:** Player and audio behavior may change without notice.
3. **Ad behavior:** The ad-skipping logic is not a universal network-level ad blocker.
4. **Playback continuity:** Anti-auto-pause behavior cannot guarantee uninterrupted playback.
5. **Audio cache size:** IndexedDB cache data consumes local storage.
6. **Browser variation:** Audio processing and storage behavior vary across browsers.
7. **Local-only persistence:** Settings and cache are not automatically synchronized between devices.
8. **No service guarantee:** YouTube Music can change the implementation paths the script relies on.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The panel does not appear**

- Confirm that the userscript is enabled on `music.youtube.com`.
- Reload the page.
- Check the browser console for initialization errors.
- Verify that another version of the script is not already injecting a panel.

**The equalizer has no audible effect**

- Confirm that the current player audio path is available to the script.
- Check browser audio permissions and output settings.
- Test with another track.
- Consider whether YouTube Music changed its audio pipeline.

**The cache is not used**

- Check whether IndexedDB is available for the site.
- Inspect browser storage restrictions.
- Remember that clearing YouTube Music site data removes the local cache.

**A feature stops working after a YouTube Music update**

Player internals and DOM structures can change independently. Identify the affected feature before changing unrelated panel components.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Start a track and adjust a setting from the floating Music panel. Compare the displayed setting with playback and check again after changing tracks. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and documented feature set. It does not claim that every theme, equalizer band, ad state, browser or audio-cache scenario has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep panel settings and localStorage keys synchronized.
- Keep Opus cache behavior separate from preference storage.
- Review IndexedDB cleanup and storage-growth behavior.
- Recheck audio processing and player hooks after YouTube Music updates.
- Avoid describing ad skipping as universal ad blocking.
- Preserve the runtime guard against duplicate initialization.
- Update this document when panel sections, storage keys or playback features change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Current userscript metadata version. Source runtime identifies its internal build as YTM Pro v7.0. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Music-Control-Center.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under the repository's GPL-3.0 license. Refer to the root license file for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Music-Control-Center.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
