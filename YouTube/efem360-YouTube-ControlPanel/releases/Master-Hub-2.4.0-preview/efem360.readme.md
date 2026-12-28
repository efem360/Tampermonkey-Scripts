<div align="center">

# ✦ efem360 YouTube Control Center · Master Hub 2.4.0-preview

**A standalone userscript that manages integrated YouTube helper features through one panel, with stored module states, dynamic-page handling and Return YouTube Dislike integration.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 2.4.0.1](https://img.shields.io/badge/Version-2.4.0.1-2563EB?style=for-the-badge)](./Master-Hub-2.4.0-preview.user.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Preview](https://img.shields.io/badge/Status-Preview-B45309?style=for-the-badge)](#guide-project)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Central Panel](#chapter-implementation-1)
  - [Module State and Storage](#chapter-implementation-2)
  - [Dynamic Page and Navigation Handling](#chapter-implementation-3)
  - [Return YouTube Dislike Integration](#chapter-implementation-4)
  - [Metadata and Runtime](#chapter-implementation-5)
  - [Source-Level Technical Reference](#chapter-implementation-6)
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

YouTube helper scripts often require separate installation, configuration and maintenance. Master Hub 2.4.0-preview groups a set of integrated helper modules behind one central panel.

The panel allows the user to enable or disable available modules and adjust their settings where the module provides configuration. The script observes YouTube's dynamic interface and single-page navigation so its features can continue operating as page content changes.

This is the standalone 2.4.0-preview release. It is an older version and should not be run alongside another Master Hub build that uses the same page UI or storage keys.

<a id="chapter-project-2"></a>

### Release status and version-specific notes

**Status: development preview.**

This is a separate development preview based on 2.3.3, not the stable release. The stable userscript remains 2.3.3. Do not install both versions together because module state and page controls may conflict.

Introduces a responsive module grid, module search, active-only filtering, active/total counts and per-module information/settings controls while retaining existing module IDs and stored setting keys. JavaScript syntax checks and Chromium fixture tests passed. Live YouTube testing is pending. Teardown, async error boundaries, Trusted Types, host behavior remain open review areas.

This file is a version-specific snapshot. It should not be treated as an alias for another Master Hub release.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Central panel for integrated YouTube helper modules.
- Per-module enable/disable state.
- Module-specific settings where implemented.
- Persistent module state through userscript manager storage.
- Dynamic DOM observation.
- YouTube single-page navigation handling.
- Return YouTube Dislike integration for dislike information.
- Userscript menu and notification integration.
- Page-level style injection.

The exact module set and settings are defined by the 2.4.0-preview source file.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*`, `https://m.youtube.com/*`, `https://music.youtube.com/*`, `https://studio.youtube.com/*` |
| Excluded pages | `*://*.youtube.com/embed/*`, `*://*.youtube.com/live_chat*` |
| Startup phase | `document-start` |
| Requested grants | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM_addValueChangeListener`, `GM_info`, `unsafeWindow`, `GM.xmlHttpRequest` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

This link opens the preview build. Test it in a separate profile with the stable build disabled.

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `2.4.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./Master-Hub-2.4.0-preview.user.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.

<a id="chapter-installation-1"></a>

### Installation

1. Install and enable a userscript manager that supports the declared GM APIs.
2. Open the source file below.
3. Add the userscript to your manager.
4. Reload YouTube.
5. Open the Master Hub panel and configure the available modules.

[Install / open the userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open the preview at wide and narrow widths, search for a module and select the active-only filter.
2. **Expected result.** Check that controls remain usable and the filter follows module state.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Central Panel

The panel is the main entry point for managing the integrated modules.

A module can be enabled or disabled without installing a separate userscript for that module. Where a module exposes additional settings, those settings are managed through the panel.

The panel's appearance and module availability depend on the current source configuration and the YouTube page context.

Hide Members-Only Videos recognizes Turkish membership badges. Disabling the module disconnects its observers and restores the cards without a page reload.

<a id="chapter-implementation-2"></a>

### Module State and Storage

The source uses userscript manager storage to retain module states and preferences.

The declared storage APIs include:

- `GM_getValue` for reading saved values.
- `GM_setValue` for storing values.

This storage is associated with the userscript manager profile. It is not an efem360 cloud account or cross-device synchronization service.

<a id="chapter-implementation-3"></a>

### Dynamic Page and Navigation Handling

YouTube is a single-page application. Navigation between videos and page sections may occur without a full document reload.

Master Hub 2.4.0-preview observes relevant DOM changes and handles navigation so integrated modules can re-evaluate the current page and maintain their controls.

Duplicate execution and stale page elements remain possible concerns when another version of Master Hub or another script modifies the same interface.

<a id="chapter-implementation-4"></a>

### Return YouTube Dislike Integration

The source declares a connection to:

- `returnyoutubedislikeapi.com`

This service provides independent dislike information. The values are not official YouTube dislike counts.

The script also declares YouTube connectivity for its page-level operations. Review the source's current request paths and permissions before installation.

<a id="chapter-implementation-5"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop/mobile, YouTube Music and YouTube Studio |
| Exclusions | Embedded players and live-chat pages |
| Version | `2.4.0.1` |
| Execution timing | `document-start` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM_addValueChangeListener`, `GM_info`, `unsafeWindow`, `GM.xmlHttpRequest` |
| Connected hosts | `returnyoutubedislikeapi.com`, `youtube.com`, `gist.github.com`, `gist.githubusercontent.com` |
| Persistent storage | Userscript manager storage |
| License | MIT |

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `YouTube Kontrol Merkezi • Master Hub` |
| Version | `2.4.0.1` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*` |
| Excluded URLs | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Execution stage | `document-start` |
| Grants | `GM_getValue`<br>`GM_setValue`<br>`GM_addStyle`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_xmlhttpRequest`<br>`GM_addValueChangeListener`<br>`GM_info`<br>`unsafeWindow`<br>`GM.xmlHttpRequest` |
| External connection permissions | `returnyoutubedislikeapi.com`<br>`youtube.com`<br>`gist.github.com`<br>`gist.githubusercontent.com` |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`, `XMLHttpRequest`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `GM storage APIs`, `local/session storage`, `IndexedDB`, `cookies`, `unsafeWindow`, `Trusted Types`

Example DOM selectors: `#autoLikerMarker`, `.ytp-progress-bar`, `video`, `#al-percent`, `#al-percent-val`, `#al-save`, `#al-debug`, `#al-reset`

#### Storage, Network, and Dependencies

Literal storage keys: `autoLiker_percent`, `autoLiker_debug`, `autoLiker_liked`, `blacklist_pro_data`, `savedwhites_pro`, `timer_pro`, `hidecomments_pro`, `enablepause_pro`, `hideshorts_pro`, `showbuttons_pro`, `shorts_gecikme`, `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`, `slopout_`

The table above lists the network permissions requested during installation.
No `@require` dependency is declared.

#### Manual Verification and Maintenance

1. Check initialization and the primary feature on a matching page.
2. If DOM observation is used, test dynamic content and SPA navigation.
3. If storage is used, verify persistence after reload.
4. Verify any declared external permission or dependency.
5. Confirm that excluded URLs do not run the script.
6. Re-check metadata and selectors after site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | `returnyoutubedislikeapi.com`, `youtube.com`, `gist.github.com`, `gist.githubusercontent.com` |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Trusted Types Note

The source includes a pass-through default Trusted Types policy when the browser supports Trusted Types and no default policy exists.

This is a compatibility behavior in the source and is not a required part of every module. A pass-through policy can affect the page's Trusted Types enforcement posture. Review this code before enabling the script in an environment that relies on strict Trusted Types protections.

<a id="chapter-privacy-2"></a>

### Privacy and External Communication

- Module states and preferences are stored through the userscript manager.
- The script communicates with Return YouTube Dislike for its dislike-data feature.
- The source declares YouTube connectivity for page-related operations.
- The script does not define an efem360 cloud account or remote settings database.
- The external dislike service is independent of YouTube and efem360.
- The 2.3.x source also declares GitHub Gist hosts for module/source synchronization and update-related operations. These are external resources and are not hosted by the efem360 repository.

Review the current source and connected hosts before enabling the script. Do not assume all data processing occurs locally.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets YouTube desktop and mobile web pages. Embedded player and live-chat routes are excluded.

It depends on YouTube's current DOM, player controls, navigation lifecycle and the availability of Return YouTube Dislike.

<a id="chapter-limits-2"></a>

### Limitations

1. **Older release:** Version 2.4.0-preview is not the latest Master Hub generation.
2. **Version conflicts:** Running it beside another Master Hub build can cause duplicate panels, event listeners or shared-storage conflicts.
3. **DOM dependency:** YouTube interface changes can affect individual modules.
4. **External service:** Dislike information depends on Return YouTube Dislike availability and its data.
5. **Estimated dislikes:** Returned dislike values are not official YouTube counts.
6. **Trusted Types:** The pass-through policy should be reviewed in strict security environments.
7. **Module scope:** Only modules included in this 2.4.0-preview source are available.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The panel does not appear**

- Confirm that the userscript is enabled.
- Reload YouTube.
- Check the browser console for initialization errors.
- Ensure another Master Hub version is not already active.

**A module does not work**

- Confirm that the module is enabled in the panel.
- Check whether the current page exposes the elements the module requires.
- Review console errors after YouTube interface changes.

**Dislike data is missing**

- Check whether Return YouTube Dislike has data for the current video.
- Inspect network errors for the declared API host.
- Remember that the service may not have an estimate for every video.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open the preview at wide and narrow widths, search for a module and select the active-only filter. Check that controls remain usable and the filter follows module state. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the 2.4.0-preview source metadata and documented architecture. It does not claim live testing of every module, YouTube page type or Return YouTube Dislike response.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this release:

- Keep module state keys consistent.
- Avoid running multiple Master Hub generations on the same page.
- Recheck dynamic navigation and observer behavior.
- Keep external host permissions limited to required services.
- Document any module added or removed from the 2.4.0-preview build.
- Review Trusted Types behavior separately from module logic.
- Update this document when module settings or integrations change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 2.4.0-preview | Introduces a responsive module grid, module search, active-only filtering, active/total counts and per-module information/settings controls while retaining existing module IDs and stored setting keys. JavaScript syntax checks and Chromium fixture tests passed. Live YouTube testing is pending. Teardown, async error boundaries, Trusted Types, host behavior remain open review areas. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./Master-Hub-2.4.0-preview.user.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./Master-Hub-2.4.0-preview.user.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
