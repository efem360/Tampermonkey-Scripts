<div align="center">

# ✦ efem360 YouTube Tabbed Layout

**A standalone userscript that reorganizes YouTube watch-page description, comments and recommendations into selectable tabs in a right-side panel.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360.readme.tr.md)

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
  - [Tab Contents](#chapter-implementation-1)
  - [Selected Tab Persistence](#chapter-implementation-2)
  - [Status Window and Menu Integration](#chapter-implementation-3)
  - [How It Works](#chapter-implementation-4)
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

The standard YouTube watch page displays the video, description, comments and recommendations in a long page layout. Viewing these areas together can reduce the available space around the video and require repeated scrolling.

efem360 YouTube Tabbed Layout places the description, comments and recommendations into a right-side panel with separate tabs. The viewer can switch between these sections without navigating away from the current video.

This is a standalone build. It does not require a remote layout library or a separate application.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Creates a right-side tab panel on supported YouTube pages.
- Provides Description, Comments and Recommendations tabs.
- Reuses existing YouTube page components rather than fetching duplicate content.
- Remembers the last selected tab.
- Stores the active-tab value through userscript manager storage when available.
- Falls back to localStorage when the manager storage API is unavailable.
- Provides a status window.
- Includes menu commands for stored values and state management.
- Supports desktop YouTube watch pages, not mobile or embedded players.
- Uses page-context execution and early startup.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` (desktop top frame; layout active on watch pages only) |
| Excluded pages | `https://www.youtube.com/live_chat*`, `https://www.youtube.com/live_chat_replay*`, `https://www.youtube.com/persist_identity*`, `/^https?://\S+\.(txt|png|jpg|jpeg|gif|xml|svg|manifest|log|ini)[^\/]*$/` |
| Startup phase | `document-start` |
| Requested grants | `GM_registerMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_addValueChangeListener` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a video with comments and a description, then switch tabs.
2. **Expected result.** The selected content is shown and the player stays available.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Tab Contents

#### Description

Displays the current video's existing description area in the tab panel.

#### Comments

Displays the current video's existing comments area in the tab panel. Loading and comment availability remain controlled by YouTube.

#### Recommendations

Displays the current video's related/recommended content in the tab panel.

The script reorganizes existing page elements; it does not create an independent recommendation or comment service.

<a id="chapter-implementation-2"></a>

### Selected Tab Persistence

The script stores the active tab through the userscript manager's storage API. If that API is not available, it uses localStorage as a fallback.

When the user returns to another video page, the previously selected tab can be restored from the stored value.

Clearing the userscript manager's stored values or the relevant localStorage data may reset the selected tab.

<a id="chapter-implementation-3"></a>

### Status Window and Menu Integration

The userscript includes a status window and registers menu commands through the userscript manager.

It declares functions for reading, writing, deleting and listing stored values, and for observing storage changes. These APIs support its state and management interface.

<a id="chapter-implementation-4"></a>

### How It Works

1. The userscript starts at `document-start` in the page context.
2. It waits for YouTube's watch-page components to become available.
3. It locates the description, comments and recommendation containers.
4. It creates the right-side tab interface.
5. It places the existing page components into the corresponding tab areas.
6. It reads the previously selected tab and restores it.
7. When the user selects another tab, it updates the visible panel and saves the new selection.

Because the script moves or reorganizes existing page components, the result depends on YouTube's current DOM structure.

<a id="chapter-implementation-5"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | Desktop YouTube |
| Exclusions | Live chat, live-chat replay, identity-persistence and selected static resources |
| Version | `1.0.1` |
| Execution timing | `document-start` |
| Grants | `GM_registerMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_addValueChangeListener` |
| Injection context | Manager default |
| Frame behavior | `@noframes` |
| External API | None declared |
| Persistent storage | Userscript manager storage with localStorage fallback |
| License | GPL-3.0 |

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Sekmeli Görünüm (Bağımsız)` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | `https://www.youtube.com/live_chat*`<br>`https://www.youtube.com/live_chat_replay*`<br>`https://www.youtube.com/persist_identity*`<br>`/^https?://\S+\.(txt&#124;png&#124;jpg&#124;jpeg&#124;gif&#124;xml&#124;svg&#124;manifest&#124;log&#124;ini)[^\/]*$/` |
| Execution stage | `document-start` |
| Grants | `GM_registerMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_addValueChangeListener` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Manager default |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Tabbed_Layout` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `requestAnimationFrame`, `setTimeout`, `GM_getValue/GM_setValue`, `localStorage`; the status uses `textContent`.

Example DOM selectors: `.tyt-tab-btn`, `.tyt-panel`, `ytd-watch-flexy`, `#secondary-inner`, `#secondary`, `#tyt-panel-info`, `#tyt-panel-comments`, `#tyt-panel-related`

#### Storage, Network, and Dependencies

Local storage key: `tabview_yt_active_tab` (allowed values `info`, `comments`, `related`).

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

- The script does not define a project account system.
- It does not send comments or descriptions to an external server.
- It does not declare a remote layout API.
- It stores the selected tab locally through the userscript manager or localStorage.
- It reorganizes content already rendered by YouTube.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata targets desktop YouTube. Mobile, embedded players, live chat, chat replay and identity-persistence routes are outside scope.

The script depends on the current YouTube description, comments and recommendation containers. YouTube may change their structure or loading lifecycle.

<a id="chapter-limits-2"></a>

### Limitations

1. **DOM dependency:** YouTube can change the containers that the script moves into the tab panel.
2. **Content loading:** Comments and recommendations remain subject to YouTube's own loading and availability.
3. **Embedded contexts:** Mobile and embedded players are not supported.
4. **Storage fallback:** The selected tab is restored only while the relevant storage data remains available.
5. **Layout conflicts:** Other scripts or styles that move the same page components can conflict.
6. **No external resources:** The standalone build does not fetch a remote layout library.
7. **Responsive variation:** Tab-panel placement may vary with viewport size and YouTube layout changes.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The tab panel does not appear**

- Confirm that the userscript is enabled.
- Reload the watch page.
- Check whether the expected description, comments and recommendation containers exist.
- Inspect the console for initialization errors.

**A tab is empty**

The corresponding YouTube component may not have loaded yet or may not be available for the current video/account.

**The selected tab is not remembered**

Check userscript manager storage permissions and localStorage availability. Clearing stored data resets the selection.

**Page layout breaks after another userscript is enabled**

Disable scripts that also move description, comments or recommendation containers and test again. Multiple layout scripts can target the same elements.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a video with comments and a description, then switch tabs. The selected content is shown and the player stays available. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. Version 1.0.1 passed source syntax validation; no new live site or cross-manager runtime test was performed.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and described layout model. It does not claim live testing across every YouTube page type, embed or browser.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the three tab targets synchronized with YouTube's current containers.
- Preserve the storage fallback behavior.
- Recheck page-context execution and frame scope.
- Avoid cloning content when moving existing page elements is sufficient.
- Keep the live-chat and identity-page exclusions accurate.
- Update this document when tabs, persistence or supported page types change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Desktop-only scope, removed unnecessary grants and Trusted Types policy; safe status text and validated saved tab values. |
| 1.0.0 | Initial standalone tabbed layout for description, comments and recommendations. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
