<div align="center">

# ✦ efem360 YouTube Advanced Control Panel

**A standalone userscript that adds a configurable control panel with approximately 80 feature plugins for comments, descriptions, navigation, thumbnails, the player, playlists and page layout.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Advanced-Control-Panel.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Source copy](https://img.shields.io/badge/Status-Source%20copy-B45309?style=for-the-badge)](#guide-project)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Feature Groups](#chapter-implementation-1)
  - [Plugin Architecture](#chapter-implementation-2)
  - [API Keys and External Resources](#chapter-implementation-3)
  - [Supported Userscript Managers](#chapter-implementation-4)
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

efem360 YouTube Advanced Control Panel is a standalone userscript that groups a broad set of YouTube interface and playback adjustments into a configurable plugin panel.

The source registers a large collection of plugins. Each plugin has its own identifier, title, page scope and runtime logic. Users can configure the available options through the panel rather than installing every feature as a separate script.

This is an extensive, third-party-derived plugin collection maintained under the efem360 metadata. It is not the same project or codebase as the separate efem360 YouTube Control Center / Master Hub.


---

<a id="guide-features"></a>

## ✨ 2. Features


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://www.youtube.com/*`, `*://m.youtube.com/*`, `*://*.youtube-nocookie.com/embed/*`, `*://youtube.googleapis.com/embed/*`, `*://raingart.github.io/options.html*` |
| Excluded pages | `*://*.youtube.com/*.xml*`, `*://*.youtube.com/error*`, `*://music.youtube.com/*`, `*://accounts.youtube.com/*`, `*://studio.youtube.com/*`, `*://*.youtube.com/redirect?*`, `*://*.youtubetranscript.com/*` |
| Startup phase | `document-start` |
| Requested grants | `GM_getResourceText`, `GM_getResourceURL`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_notification`, `GM_openInTab`, `unsafeWindow` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

This directory contains a standalone source copy. If you test it alongside Master Hub, disable the overlapping module.

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Advanced-Control-Panel.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.

<a id="chapter-installation-1"></a>

### Installation

1. Install one of the supported userscript managers.
2. Open the source file below.
3. Add the userscript to the manager.
4. Review the manager compatibility and permissions.
5. Open YouTube and use the control panel to configure the plugins.

[Install / open the userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a video with comments and use the filter and the floating comments window.
2. **Expected result.** Check the filtered list and confirm that the player remains usable.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Feature Groups

The current source contains approximately 80 plugin entries. The main groups include:

#### Comments and Description

- Sort comments by engagement.
- Open comments or descriptions in popup/modal panels.
- Expand or collapse comments.
- Change avatar shape.
- Hide comments or selected metadata.
- Expand descriptions.
- Prevent timestamp clicks from scrolling the page to the top.
- Retrieve comment threads and replies through YouTube API requests.

The comment retrieval feature can use a personal YouTube Data API key. The source warns that requests without a personal key are subject to a 500-comment limit.

#### Channel and Navigation

- Clear or control selected redirect links.
- Show channel video counts.
- Format video publication dates.
- Change the default channel tab.
- Add channel RSS links.
- Redirect the home page to subscriptions.
- Collapse the navigation panel.
- Open selected embedded videos in a popup.
- Move selected page areas into the sidebar.

#### Search and Thumbnail Controls

- Search filters.
- Block thumbnails by title.
- Hide selected thumbnails or pages.
- Mark watched thumbnails.
- Normalize thumbnail title capitalization.
- Control thumbnail grid count.
- Stop thumbnail preview playback on hover.
- Filter selected channels and content.

#### Player and Playback

- Adjust player layout and aspect ratio.
- Keep player shortcuts active.
- Jump by time or chapter.
- Change progress-bar appearance.
- Hide selected player controls.
- Add loop controls.
- Display remaining time or live duration.
- Adjust volume and playback speed.
- Remember playback position.
- Set video quality.
- Pin the player while scrolling.
- Pause playback when switching tabs.
- Control theater mode and fullscreen scrolling.
- Adjust subtitle appearance.

#### Playlist and Related Content

- Collapse the playlist.
- Extend playlist length.
- Add autoplay controls.
- Reverse playlist order.
- Display playlist duration.
- Collapse related videos.

#### Additional Integrations

- Return YouTube Dislike display.
- SponsorBlock integration.
- Transcript access.
- Region availability/unblock helpers.
- Selected content-warning handling.

Availability and behavior vary by plugin and the current YouTube page type. The source's plugin definitions are authoritative.

<a id="chapter-implementation-2"></a>

### Plugin Architecture

Each plugin is registered with an identifier, title, description, supported page context and runtime function.

The panel reads the plugin definitions and user settings, then starts the selected plugin logic on supported pages.

The script uses YouTube's dynamic page lifecycle and a MutationObserver-based helper layer to detect page transitions and newly available elements.

<a id="chapter-implementation-3"></a>

### API Keys and External Resources

Some features use YouTube API requests. The comment sorting/modal feature can use a personal YouTube Data API key configured through the panel.

The userscript also matches an external options page at `raingart.github.io/options.html` and declares resource, tab-opening and notification APIs. Review the current source and any remote resource handling before enabling the script.

Do not place a private API key in a public issue, repository commit or screenshot.

<a id="chapter-implementation-4"></a>

### Supported Userscript Managers

The source explicitly handles manager compatibility:

| Manager | Source behavior |
|---|---|
| Tampermonkey | Supported |
| Violentmonkey | Supported |
| ScriptCat | Supported |
| OrangeMonkey | Supported |
| FireMonkey | Incomplete support warning |
| Greasemonkey | Not supported |
| Stay | Not tested |
| Direct Chromium execution | Not supported |

The source requires userscript-manager APIs and MutationObserver support. It is not a plain bookmarklet or standalone browser extension.

<a id="chapter-implementation-5"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop/mobile, YouTube no-cookie embeds, YouTube API embeds and the configured external options page |
| Exclusions | XML/error pages, YouTube Music, Accounts, Studio, redirect routes and transcript site |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `GM_getResourceText`, `GM_getResourceURL`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_notification`, `GM_openInTab`, `unsafeWindow` |
| External page | `raingart.github.io/options.html` |
| License | GPL-3.0 |

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Gelişmiş Kontrol Paneli` |
| Version | `1.0.0` |
| Matched URLs | `*://www.youtube.com/*`<br>`*://m.youtube.com/*`<br>`*://*.youtube-nocookie.com/embed/*`<br>`*://youtube.googleapis.com/embed/*`<br>`*://raingart.github.io/options.html*` |
| Excluded URLs | `*://*.youtube.com/*.xml*`<br>`*://*.youtube.com/error*`<br>`*://music.youtube.com/*`<br>`*://accounts.youtube.com/*`<br>`*://studio.youtube.com/*`<br>`*://*.youtube.com/redirect?*`<br>`*://*.youtubetranscript.com/*` |
| Execution stage | `document-start` |
| Grants | `GM_getResourceText`<br>`GM_getResourceURL`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_openInTab`<br>`unsafeWindow` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js` |

#### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM storage APIs`, `local/session storage`, `unsafeWindow`, `clipboard`

Example DOM selectors found in the source: `td label[for]`, `.sortable`, `[data-modal]`, `#expander[collapsed]`, `#meta [collapsed] #more, [description-collapsed] #description #expand`, `span.bold.yt-formatted-string:not(:empty)`, `tp-yt-paper-dialog`, `input[type=search]`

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

- Plugin settings are handled through userscript manager storage.
- Comment retrieval uses YouTube API requests and may require a personal API key.
- The source can open the configured external options page.
- The script runs within YouTube page contexts and reads page data required by individual plugins.
- API keys and account-related data should be treated as private configuration.

Review the source and the destination of any configured API or resource request. The userscript is not a local-only tool when an enabled feature requests remote YouTube data.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Limitations

1. **Large plugin surface:** A YouTube update can break one plugin without breaking the others.
2. **Manager APIs required:** Direct Chromium execution is not supported.
3. **Manager compatibility:** FireMonkey support is incomplete; Greasemonkey is rejected; Stay is untested.
4. **API key and quota:** Comment retrieval is subject to YouTube API limits; the source warns of a 500-comment limit without a personal key.
5. **Page scope:** Some plugins run only on watch pages or selected contexts.
6. **External options page:** The configured options page is outside the efem360 repository.
7. **DOM dependency:** Most interface features rely on current YouTube selectors and page lifecycle.
8. **Independent modules:** Plugin settings and cleanup behavior are feature-specific.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The script reports an unsupported manager**

Use a manager listed as supported above. FireMonkey is marked incomplete, Greasemonkey is not supported, and Stay has not been tested.

**A plugin does not appear or run**

- Confirm that the plugin is enabled.
- Check the current page type against the plugin's supported context.
- Inspect the console for selector or API errors.
- Recheck whether YouTube changed the relevant page element.

**Comment retrieval stops at 500**

The source warns that comment retrieval without a personal YouTube Data API key is limited to 500 comments. Configure a valid key through the relevant setting if you need to request more.

**A feature stops after YouTube changes**

Identify the plugin ID and its runtime before changing unrelated plugins. The panel contains many independent feature modules.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a video with comments and use the filter and the floating comments window. Check the filtered list and confirm that the player remains usable. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and plugin definitions. It does not claim that all plugins have been tested live on every YouTube page type or userscript manager.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Preserve stable plugin IDs because settings are associated with them.
- Keep each plugin's page scope and cleanup behavior isolated.
- Do not merge unrelated features into one runtime without a clear reason.
- Review API key handling and external resources.
- Test comment API behavior separately from DOM-only plugins.
- Keep manager compatibility checks synchronized with the APIs used.
- Update the feature-group list when plugins are added or removed.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | efem360-maintained metadata and documentation for the large Advanced Control Panel plugin collection. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Advanced-Control-Panel.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed and maintained by **Kemal Kalender (efem360)** under GPL-3.0. The source includes a broad plugin implementation with its own internal notices; preserve applicable upstream attribution and license notices when modifying or redistributing it.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Advanced-Control-Panel.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
