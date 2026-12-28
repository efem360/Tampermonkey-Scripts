<div align="center">

# ✦ efem360 YouTube Show Commenter Names

**A userscript that replaces supported commenter and live-chat handle labels with channel names when the required name data is already available in the page.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Show-Commenter-Names.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Supported Surfaces](#chapter-implementation-1)
  - [How It Works](#chapter-implementation-2)
  - [Metadata and Runtime](#chapter-implementation-3)
  - [Source-Level Technical Reference](#chapter-implementation-4)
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

YouTube increasingly displays channel handles such as `@handle` in comments and live chat. A handle is useful as a unique channel reference, but some users prefer to see the channel's display name in the conversation.

efem360 YouTube Show Commenter Names attempts to display the channel name instead of the handle on supported YouTube surfaces.

The script depends on channel-name information already exposed by the page. It does not query a separate channel directory or invent a name when the required data is unavailable.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Detects supported commenter and chat author labels.
- Uses available channel-name data to replace handle presentation.
- Processes comments and live-chat entries added after page load.
- Observes DOM changes through a MutationObserver-based element watcher.
- Supports the listed YouTube, Music and Studio hosts.
- Avoids requiring an external channel-name API.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*`, `https://music.youtube.com/*`, `https://studio.youtube.com/*` |
| Excluded pages | `https://www.youtube.com/persist_identity`, `https://studio.youtube.com/persist_identity`, `https://studio.youtube.com/ytscframe`, `https://www.youtube.com/embed/*` |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Show-Commenter-Names.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Expand comments containing a handle and a known channel name.
2. **Expected result.** Check the displayed name and the fallback for unresolved names.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Supported Surfaces

The metadata includes:

- YouTube.
- YouTube Music.
- YouTube Studio.

The description also identifies supported live-chat contexts. Certain identity, persistence and embedded pages are explicitly excluded by the userscript metadata.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript starts after the document reaches the configured idle stage.
2. It observes the page for newly inserted elements.
3. It identifies supported author/handle elements.
4. It checks whether channel-name data is available in the current page context.
5. When a usable channel name is found, it updates the displayed label.
6. Newly rendered comments or chat entries are processed as the page changes.

The script changes the visible author label. It does not change the channel's actual handle or account identity.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `www.youtube.com`, `music.youtube.com`, `studio.youtube.com` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| Exclusions | Identity persistence pages, Studio frame and YouTube embeds |
| External API | None declared |
| Persistent storage | None documented |

<a id="chapter-implementation-4"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Yorumcu İsimlerini Göster` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*` |
| Excluded URLs | `https://www.youtube.com/persist_identity`<br>`https://studio.youtube.com/persist_identity`<br>`https://studio.youtube.com/ytscframe`<br>`https://www.youtube.com/embed/*` |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Show_Commenter_Names` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`

Example DOM selectors: `#author-name`, `#banner-text .bold`, `span`, `#before-content-buttons > :last-child .ytSpecButtonShapeNextButtonTextContent`, `#author-name-v2`, `#message .bold`, `#text`, `.author-text`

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

- The script does not collect channel or account information.
- It does not send handles or names to a project-owned server.
- It does not declare an external channel lookup service.
- It uses information already available in the rendered page.
- It changes the displayed text of supported author labels.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript targets YouTube, YouTube Music and YouTube Studio. It excludes specific identity persistence pages, the Studio frame route and embedded YouTube players.

Its selectors and data extraction depend on the current comment, chat and author DOM structures. A page that exposes only a handle and no channel-name data cannot be converted reliably.

<a id="chapter-limits-2"></a>

### Limitations

1. **Data availability:** A channel name must be present or derivable from data already exposed to the page.
2. **Surface variation:** Comments, live chat, Music and Studio may render author information differently.
3. **Website changes:** YouTube can change author elements, labels and DOM structure.
4. **Presentation only:** The script does not rename channels or change account identity.
5. **No external lookup:** It does not retrieve missing names from a separate service.
6. **Excluded pages:** The metadata excludes selected identity and embedded contexts.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**Handles remain visible**

- Confirm that the current page is one of the supported hosts.
- Check whether the page exposes the channel display name.
- Reload the page after enabling the script.
- Inspect whether YouTube changed the author element structure.

**Some comments show channel names and others do not**

The script can only replace labels when usable channel-name data is available. Different YouTube surfaces may expose different information.

**Names change back after scrolling**

Newly inserted content should be observed. If YouTube changes its renderer or inserts author elements in a different structure, the watcher may need an update.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Expand comments containing a handle and a known channel name. Check the displayed name and the fallback for unresolved names. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current metadata and documented behavior. It does not claim live verification across every YouTube, Music, Studio or live-chat renderer.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating the script:

- Preserve the distinction between handle and display name.
- Do not infer a channel name from unrelated text.
- Recheck the supported host and exclusion list.
- Verify that the MutationObserver does not repeatedly rewrite already processed labels.
- Update this document when new surfaces or data sources are supported.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version for replacing supported @handle labels with available channel names. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Show-Commenter-Names.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Show-Commenter-Names.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
