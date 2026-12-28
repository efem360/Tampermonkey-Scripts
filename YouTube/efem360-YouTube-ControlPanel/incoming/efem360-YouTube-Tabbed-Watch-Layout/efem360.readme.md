<div align="center">

# ✦ efem360 YouTube Tabbed Layout

### Description, Comments and Recommendations in a Right-Side Tab Panel

**A standalone userscript that reorganizes YouTube watch-page description, comments and recommendations into selectable tabs in a right-side panel.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Tabbed-Watch-Layout.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

The standard YouTube watch page displays the video, description, comments and recommendations in a long page layout. Viewing these areas together can reduce the available space around the video and require repeated scrolling.

efem360 YouTube Tabbed Layout places the description, comments and recommendations into a right-side panel with separate tabs. The viewer can switch between these sections without navigating away from the current video.

This is a standalone build. It does not require a remote layout library or a separate application.



## Archived Source Copy

This directory preserves a separate incoming copy of the Tabbed Watch Layout userscript inside the YouTube ControlPanel source collection. The standalone project folder remains the primary location for the independently maintained script. This copy is retained for source comparison and ControlPanel integration work.

<a id="guide-features"></a>

## Main Features

- Creates a right-side tab panel on supported YouTube pages.
- Provides Description, Comments and Recommendations tabs.
- Reuses existing YouTube page components rather than fetching duplicate content.
- Remembers the last selected tab.
- Stores the active-tab value through userscript manager storage when available.
- Falls back to localStorage when the manager storage API is unavailable.
- Provides a status window.
- Includes menu commands for stored values and state management.
- Supports selected desktop, mobile and embedded YouTube contexts.
- Uses page-context execution and early startup.

## Tab Contents

### Description

Displays the current video's existing description area in the tab panel.

### Comments

Displays the current video's existing comments area in the tab panel. Loading and comment availability remain controlled by YouTube.

### Recommendations

Displays the current video's related/recommended content in the tab panel.

The script reorganizes existing page elements; it does not create an independent recommendation or comment service.

## Selected Tab Persistence

The script stores the active tab through the userscript manager's storage API. If that API is not available, it uses localStorage as a fallback.

When the user returns to another video page, the previously selected tab can be restored from the stored value.

Clearing the userscript manager's stored values or the relevant localStorage data may reset the selected tab.

## Status Window and Menu Integration

The userscript includes a status window and registers menu commands through the userscript manager.

It declares functions for reading, writing, deleting and listing stored values, and for observing storage changes. These APIs support its state and management interface.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts at `document-start` in the page context.
2. It waits for YouTube's watch-page components to become available.
3. It locates the description, comments and recommendation containers.
4. It creates the right-side tab interface.
5. It places the existing page components into the corresponding tab areas.
6. It reads the previously selected tab and restores it.
7. When the user selects another tab, it updates the visible panel and saves the new selection.

Because the script moves or reorganizes existing page components, the result depends on YouTube's current DOM structure.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager that supports the declared GM storage and menu APIs.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it on YouTube.
5. Open a video watch page and use the tabs in the right-side panel.

[Install / open the userscript source](./efem360-YouTube-Tabbed-Watch-Layout.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop, mobile and selected embed hosts |
| Exclusions | Live chat, live-chat replay, identity-persistence and selected static resources |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `GM_registerMenuCommand`, `GM_unregisterMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_listValues`, `GM_addValueChangeListener` |
| Injection context | Page |
| Frame behavior | All frames enabled by metadata |
| External API | None declared |
| Persistent storage | Userscript manager storage with localStorage fallback |
| License | GPL-3.0 |

## Privacy and Data Handling

- The script does not define a project account system.
- It does not send comments or descriptions to an external server.
- It does not declare a remote layout API.
- It stores the selected tab locally through the userscript manager or localStorage.
- It reorganizes content already rendered by YouTube.

## Compatibility

The metadata includes YouTube desktop, mobile and selected embedded-player hosts. Live-chat pages, live-chat replay and identity-persistence routes are excluded.

The script depends on the current YouTube description, comments and recommendation containers. YouTube may change their structure or loading lifecycle.

<a id="guide-limits"></a>

## Limitations

1. **DOM dependency:** YouTube can change the containers that the script moves into the tab panel.
2. **Content loading:** Comments and recommendations remain subject to YouTube's own loading and availability.
3. **Embedded contexts:** Frame support depends on the actual embedded page structure.
4. **Storage fallback:** The selected tab is restored only while the relevant storage data remains available.
5. **Layout conflicts:** Other scripts or styles that move the same page components can conflict.
6. **No external resources:** The standalone build does not fetch a remote layout library.
7. **Responsive variation:** Tab-panel placement may vary with viewport size and YouTube layout changes.

<a id="guide-troubleshooting"></a>

## Troubleshooting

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

## Development and Maintenance

When updating this script:

- Keep the three tab targets synchronized with YouTube's current containers.
- Preserve the storage fallback behavior.
- Recheck page-context execution and frame scope.
- Avoid cloning content when moving existing page elements is sufficient.
- Keep the live-chat and identity-page exclusions accurate.
- Update this document when tabs, persistence or supported page types change.

## Verification Status

This document reflects the current source metadata and described layout model. It does not claim live testing across every YouTube page type, embed or browser.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial standalone tabbed layout for description, comments and recommendations. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Sekmeli Görünüm (Bağımsız)` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://www.youtube.com/embed/*`<br>`https://www.youtube-nocookie.com/embed/*`<br>`https://m.youtube.com/*` |
| Excluded URLs | `https://www.youtube.com/live_chat*`<br>`https://www.youtube.com/live_chat_replay*`<br>`https://www.youtube.com/persist_identity*`<br>`/^https?://\S+\.(txt&#124;png&#124;jpg&#124;jpeg&#124;gif&#124;xml&#124;svg&#124;manifest&#124;log&#124;ini)[^\/]*$/` |
| Execution stage | `document-start` |
| Grants | `GM_registerMenuCommand`<br>`GM_unregisterMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_deleteValue`<br>`GM_listValues`<br>`GM_addValueChangeListener` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | `page` |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js` |

### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `requestAnimationFrame`, `setTimeout`, `GM storage APIs`, `local/session storage`, `Trusted Types`

Example DOM selectors found in the source: `.tyt-tab-btn`, `.tyt-panel`, `ytd-watch-flexy`, `#secondary-inner`, `#secondary`, `#tyt-panel-info`, `#tyt-panel-comments`, `#tyt-panel-related`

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

- [Userscript source](./efem360-YouTube-Tabbed-Watch-Layout.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
