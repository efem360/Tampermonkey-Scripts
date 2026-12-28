<div align="center">

# ✦ efem360 YouTube Hide Live Chat by Default

**A userscript that automatically collapses the live-chat panel on supported YouTube live-stream pages and reapplies the preference during single-page navigation.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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

The live-chat panel can occupy a significant part of the YouTube watch page when opening a live stream. This userscript attempts to start supported live-stream pages with chat collapsed and to reapply the hidden state when YouTube navigates between pages without a full reload.

It changes the page layout only. It does not disable live chat, block chat messages, change account settings, or prevent the user from reopening the panel through YouTube's own controls.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Detects supported YouTube live-chat components.
- Collapses the chat panel by default.
- Rechecks the chat component when YouTube updates the page.
- Preserves the intended collapsed state during supported single-page navigation.
- Allows the user to reopen chat using YouTube's native interface.
- Runs early to handle chat initialization.
- Excludes embedded player pages.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` |
| Excluded pages | `https://www.youtube.com/embed/*` |
| Startup phase | `document-start` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Hide-Live-Chat-by-Default.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open a live stream with chat, expand chat manually and navigate to another stream.
2. **Expected result.** Check the initial collapsed state and behavior after manual interaction.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### How It Works

1. The userscript starts at `document-start`.
2. It waits for or observes the relevant live-chat component.
3. When the supported chat area becomes available, it applies the collapsed/hidden state.
4. It monitors page changes so the state can be applied again when YouTube creates a new chat component.
5. The user can still use YouTube's own interface to reopen the chat.

The script does not remove the chat service or intercept chat-message network requests.

<a id="chapter-implementation-2"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Excluded page | `https://www.youtube.com/embed/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-3"></a>

### Source-Level Technical Reference

#### Userscript Metadata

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

#### Browser APIs and DOM Integration

APIs found in source: No additional API pattern found.

Example DOM selectors: No fixed DOM selector was found.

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

- The script does not collect account or chat information.
- It does not send messages or chat content to a project server.
- It does not call an external API.
- It does not store chat history or user preferences.
- It changes the visibility state of the chat interface in the browser.

YouTube continues to operate the live-chat service and process chat messages normally.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript targets the standard YouTube web host and excludes embedded player pages.

It depends on YouTube's live-chat component, its current collapse controls and the site's navigation lifecycle. Changes to those components can affect automatic collapsing.

<a id="chapter-limits-2"></a>

### Limitations

1. **Live-stream context:** The feature is intended for pages that contain YouTube live chat.
2. **Embed exclusion:** Embedded player pages are not included.
3. **DOM dependency:** YouTube may change the chat component or its control labels.
4. **Visibility only:** The script does not disable the chat service or prevent messages from arriving.
5. **User override:** The user can reopen the panel with YouTube's native control.
6. **No persistent settings:** The current version does not expose a saved on/off preference.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**Chat remains open**

- Confirm that the userscript is enabled.
- Reload the live-stream page.
- Check whether the page contains the expected live-chat component.
- Inspect whether YouTube changed the chat collapse control.

**Chat closes and then reopens**

YouTube may rebuild the chat component after navigation or player initialization. The script must recognize the new component to reapply the collapsed state.

**The chat cannot be reopened**

Use YouTube's native chat control. If it is unavailable, temporarily disable the userscript and reload the page.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open a live stream with chat, expand chat manually and navigate to another stream. Check the initial collapsed state and behavior after manual interaction. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and declared behavior. It does not claim live testing across every live-stream layout, browser or YouTube account.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the embed exclusion intact unless support is deliberately added.
- Recheck the live-chat component and collapse control after YouTube UI changes.
- Ensure that the script changes visibility rather than blocking chat requests.
- Test state reapplication during single-page navigation.
- Update this document when page coverage or state behavior changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version for default live-chat collapsing and navigation-state reapplication. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Hide-Live-Chat-by-Default.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
