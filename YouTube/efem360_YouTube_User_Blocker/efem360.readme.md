<div align="center">

# ✦ efem360 YouTube User Blocker

**A userscript that hides content from blacklisted channels, supports a whitelist for exceptions and provides a separate Shorts-filtering option.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--or--later-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_User_Blocker/efem360.readme.tr.md)

**Original work: Schegge · Adaptation: Kemal Kalender (efem360)**

</div>

---

## 📖 Table of contents

- [1. About the project](#guide-project)
- [2. Features](#guide-features)
- [3. Supported pages and requirements](#guide-requirements)
- [4. Installation and updates](#guide-installation)
- [5. Usage and configuration](#guide-usage)
- [6. Architecture and source reference](#guide-implementation)
  - [Blacklist and Whitelist](#chapter-implementation-1)
  - [Shorts Filtering](#chapter-implementation-2)
  - [Matching and Dynamic Content](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Source-Level Technical Reference](#chapter-implementation-5)
- [7. Permissions, data and privacy](#guide-privacy)
- [8. Compatibility and limitations](#guide-limits)
  - [Storage and GM API Compatibility](#chapter-limits-1)
  - [Compatibility](#chapter-limits-2)
  - [Limitations](#chapter-limits-3)
- [9. Troubleshooting](#guide-troubleshooting)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
- [12. License and project links](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

YouTube can show videos and comments from channels that a viewer does not want to see. Hiding each item individually does not provide a consistent channel-level filter.

efem360 YouTube User Blocker maintains blacklist and whitelist records and uses them to hide matching video cards and comments. It also provides a separate option for hiding Shorts.

The script changes the visible page content. It does not block a channel at the YouTube account level, modify subscriptions or prevent the channel from uploading content.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Maintains a blacklist of channels/users.
- Maintains a whitelist for exceptions.
- Hides video cards from blacklisted channels.
- Hides comments authored by blacklisted channels.
- Provides a separate Shorts-hiding option.
- Stores list and option data through userscript manager storage.
- Observes dynamically inserted YouTube content.
- Uses a GM compatibility wrapper for supported storage and notification APIs.
- Excludes embedded players and live-chat pages.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` |
| Excluded pages | `*://*.youtube.com/embed/*`, `*://*.youtube.com/live_chat*` |
| Startup phase | `document-end` |
| Requested grants | `GM_getValue`, `GM_setValue`, `GM_notification`, `GM.getValue`, `GM.setValue`, `GM.notification` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.

<a id="chapter-installation-1"></a>

### Installation and Setup

1. Install and enable a userscript manager that supports the declared GM storage and notification APIs.
2. Open the source file below.
3. Add the userscript to the manager.
4. Open YouTube.
5. Use the script's menu/interface to add channels to the blacklist or whitelist.
6. Configure Shorts filtering separately.

[Install / open the userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Add a test channel to the blocklist and visit a page with content from it.
2. **Expected result.** Compare blocked content with items that should remain visible.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Blacklist and Whitelist

#### Blacklist

Channels or users added to the blacklist are treated as blocked content sources. Matching videos and comments are hidden when the relevant channel/author information is available.

#### Whitelist

The whitelist provides exceptions. A channel included in the whitelist is intended to remain visible even when a matching blacklist entry would otherwise hide it.

The exact priority between list entries follows the current source implementation. Keep the two lists separate when managing them.

<a id="chapter-implementation-2"></a>

### Shorts Filtering

The script includes a separate Shorts-hiding option.

This option is distinct from channel blacklist matching. It allows the user to control Shorts visibility independently of whether a channel is blacklisted.

<a id="chapter-implementation-3"></a>

### Matching and Dynamic Content

The script compares available channel/author information from YouTube page elements against stored list records.

YouTube loads and replaces content dynamically. The script observes page changes and processes newly inserted elements so that filtering can continue while scrolling and navigating.

Matching depends on the channel information exposed by the current renderer. A card or comment without usable author data may not be classified.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Exclusions | YouTube embedded players and live-chat pages |
| Version | `1.0.1` |
| Execution timing | `document-end` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_notification`, `GM.getValue`, `GM.setValue`, `GM.notification` |
| External API | None declared |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0-or-later |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Kullanıcı Engelleyici` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Execution stage | `document-end` |
| Grants | `GM_getValue`<br>`GM_setValue`<br>`GM_notification`<br>`GM.getValue`<br>`GM.setValue`<br>`GM.notification` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_User_Blocker` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js` |

#### Browser APIs and DOM Integration

APIs found in source: `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `textContent`

Example DOM selectors: `.byu-add`

#### Storage, Network, and Dependencies

Literal storage keys: `byuver`, `sep`, `timer`, `hidecomments`, `enablepause`, `enableadd`, `hideshorts`, `videoowner`, `savedblocks`, `savedwhites`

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

- Blacklist and whitelist entries are stored through the userscript manager.
- The script does not declare a project-owned list synchronization service.
- It does not send channel lists to an efem360 server.
- It does not declare an external channel lookup API.
- Filtering is performed locally against information rendered by YouTube.

The lists may reveal personal content preferences. Protect the userscript manager profile, especially on shared browser profiles.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Storage and GM API Compatibility

The userscript declares both legacy and modern GM-style APIs for value storage and notifications.

The source includes an internal compatibility wrapper that maps legacy functions to the modern `GM` object when necessary.

Stored lists and options are kept through userscript manager storage. They are not stored in an efem360 cloud database.

<a id="chapter-limits-2"></a>

### Compatibility

The script targets `www.youtube.com` and excludes embedded player and live-chat pages.

It depends on YouTube's current video-card, comment-author and Shorts renderer structures. Changes to DOM selectors or author metadata may affect filtering.

<a id="chapter-limits-3"></a>

### Limitations

1. **Channel data required:** Matching depends on usable channel or author information.
2. **DOM dependency:** YouTube may change video cards, comments or Shorts structures.
3. **Visual filtering only:** Hiding an element does not block the channel at account level.
4. **Whitelist priority:** Exceptions depend on the current source's matching order.
5. **Shorts are separate:** Shorts filtering is a distinct option from the channel blacklist.
6. **No server synchronization:** The current implementation stores lists through the userscript manager.
7. **Excluded contexts:** Embedded player and live-chat pages are not targeted.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**A blacklisted channel remains visible**

- Confirm that the channel is present in the blacklist.
- Check whether the page exposes a channel ID or recognizable author information.
- Reload YouTube after changing the list.

**A whitelisted channel is hidden**

Check that the whitelist entry matches the channel identity used by the current page. Review the source's list-priority behavior if both lists contain the same channel.

**Comments are not filtered**

The comment renderer may expose author information differently from video cards. YouTube markup changes can require selector updates.

**Shorts remain visible**

Check the separate Shorts option. Adding a channel to the blacklist and enabling Shorts filtering are different controls.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Add a test channel to the blocklist and visit a page with content from it. Compare blocked content with items that should remain visible. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. Version 1.0.1 passed source syntax and six narrow mocked local-menu checks; no new live site or cross-manager runtime test was performed.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and documented behavior. It does not claim live verification across every YouTube renderer, channel identity format or userscript manager.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep blacklist and whitelist data structures distinct.
- Preserve the intended exception priority.
- Test video-card, comment and Shorts filtering separately.
- Keep the legacy/modern GM API wrapper aligned with supported managers.
- Recheck exclusions for embeds and live chat.
- Update this document when list matching, storage or filtering behavior changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Corrected upstream attribution; removed permissive Trusted Types and HTML insertion; options use local DOM and values. |
| 1.0.0 | Initial documented blacklist, whitelist, comment/video filtering and separate Shorts option. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_User_Blocker/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

This is an adaptation of **Block Youtube Users** by **Schegge**, upstream v2.6.2.9, original namespace `https://codeberg.org/schegge`. [Original source and author](https://greasyfork.org/en/scripts/11057-block-youtube-users/code). The original author explicitly permits adaptation and sharing under GPL-3.0-or-later. The efem360 adaptation and 1.0.1 changes are by **Kemal Kalender**. The entire derivative is distributed under GPL-3.0-or-later, without warranty; see the [full GPL license](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE). This is local display filtering, not YouTube account blocking.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
