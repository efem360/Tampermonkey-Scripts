<div align="center">

# ✦ efem360 YouTube Hide Live Chat by Default

### Start Live Streams with Chat Collapsed

**A userscript that automatically collapses the live-chat panel on supported YouTube live-stream pages and reapplies the preference during single-page navigation.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

The live-chat panel can occupy a significant part of the YouTube watch page when opening a live stream. This userscript attempts to start supported live-stream pages with chat collapsed and to reapply the hidden state when YouTube navigates between pages without a full reload.

It changes the page layout only. It does not disable live chat, block chat messages, change account settings, or prevent the user from reopening the panel through YouTube's own controls.

<a id="guide-features"></a>

## Main Features

- Detects supported YouTube live-chat components.
- Collapses the chat panel by default.
- Rechecks the chat component when YouTube updates the page.
- Preserves the intended collapsed state during supported single-page navigation.
- Allows the user to reopen chat using YouTube's native interface.
- Runs early to handle chat initialization.
- Excludes embedded player pages.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts at `document-start`.
2. It waits for or observes the relevant live-chat component.
3. When the supported chat area becomes available, it applies the collapsed/hidden state.
4. It monitors page changes so the state can be applied again when YouTube creates a new chat component.
5. The user can still use YouTube's own interface to reopen the chat.

The script does not remove the chat service or intercept chat-message network requests.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Enable it on YouTube.
5. Open a live-stream watch page.

[Install / open the userscript source](./efem360-YouTube-Hide-Live-Chat-by-Default.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Excluded page | `https://www.youtube.com/embed/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

## Privacy and Data Handling

- The script does not collect account or chat information.
- It does not send messages or chat content to a project server.
- It does not call an external API.
- It does not store chat history or user preferences.
- It changes the visibility state of the chat interface in the browser.

YouTube continues to operate the live-chat service and process chat messages normally.

## Compatibility

The userscript targets the standard YouTube web host and excludes embedded player pages.

It depends on YouTube's live-chat component, its current collapse controls and the site's navigation lifecycle. Changes to those components can affect automatic collapsing.

<a id="guide-limits"></a>

## Limitations

1. **Live-stream context:** The feature is intended for pages that contain YouTube live chat.
2. **Embed exclusion:** Embedded player pages are not included.
3. **DOM dependency:** YouTube may change the chat component or its control labels.
4. **Visibility only:** The script does not disable the chat service or prevent messages from arriving.
5. **User override:** The user can reopen the panel with YouTube's native control.
6. **No persistent settings:** The current version does not expose a saved on/off preference.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**Chat remains open**

- Confirm that the userscript is enabled.
- Reload the live-stream page.
- Check whether the page contains the expected live-chat component.
- Inspect whether YouTube changed the chat collapse control.

**Chat closes and then reopens**

YouTube may rebuild the chat component after navigation or player initialization. The script must recognize the new component to reapply the collapsed state.

**The chat cannot be reopened**

Use YouTube's native chat control. If it is unavailable, temporarily disable the userscript and reload the page.

## Development and Maintenance

When updating this script:

- Keep the embed exclusion intact unless support is deliberately added.
- Recheck the live-chat component and collapse control after YouTube UI changes.
- Ensure that the script changes visibility rather than blocking chat requests.
- Test state reapplication during single-page navigation.
- Update this document when page coverage or state behavior changes.

## Verification Status

This document reflects the current source metadata and declared behavior. It does not claim live testing across every live-stream layout, browser or YouTube account.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version for default live-chat collapsing and navigation-state reapplication. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | `https://www.youtube.com/embed/*` |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js` |

### Browser APIs and DOM Integration

APIs found in source: No additional API pattern found.

Example DOM selectors: No fixed DOM selector was found.

### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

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

- [Userscript source](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
