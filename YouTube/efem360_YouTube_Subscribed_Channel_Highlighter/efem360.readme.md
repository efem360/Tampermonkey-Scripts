<div align="center">

# ✦ efem360 YouTube Subscribed Channel Highlighter

**A userscript that tracks subscribed channels by channel ID, username and channel name, then highlights matching channel links in green across YouTube pages.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Matching Priority](#chapter-implementation-1)
  - [Synchronization](#chapter-implementation-2)
  - [Highlighting Behavior](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Source-Level Technical Reference](#chapter-implementation-5)
- [7. Permissions, data and privacy](#guide-privacy)
- [8. Compatibility and limitations](#guide-limits)
- [9. Troubleshooting](#guide-troubleshooting)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
- [12. License and project links](#guide-license)
  - [Upstream Attribution](#chapter-license-1)
  - [License and Attribution](#chapter-license-2)
  - [Project Links](#chapter-license-3)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

When browsing YouTube feeds, search results or comments, it is not always easy to recognize whether a channel is already subscribed.

efem360 YouTube Subscribed Channel Highlighter maintains subscription records and highlights matching channel links in green. It can identify channels using channel IDs, usernames and channel names, with channel ID as the preferred identifier.

The source includes synchronization through GitHub Gist and a userscript menu interface. Review the configured Gist source and permissions before enabling synchronization.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Tracks subscribed channels using channel IDs.
- Supports username and channel-name matching as secondary identifiers.
- Highlights matching channel links in green.
- Stores subscription records in userscript manager storage.
- Provides menu commands for synchronization and management.
- Supports GitHub Gist synchronization.
- Listens for userscript storage changes.
- Scans channel links in dynamically updated YouTube pages.
- Includes update-check logic in the source.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_xmlhttpRequest`, `GM_info` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Subscribed-Channel-Highlighter.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Load subscriptions and compare a subscribed channel link with an unrelated link.
2. **Expected result.** Check the highlight where the script recognizes a matching channel identifier.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Matching Priority

The script supports multiple identifiers:

1. Channel ID.
2. Username/handle.
3. Channel display name.

Channel ID is the preferred matching key because display names and handles can change or may not be unique in all contexts.

When a page does not expose usable channel information, the link cannot be reliably highlighted.

<a id="chapter-implementation-2"></a>

### Synchronization

The source declares access to:

- `gist.github.com`
- `gist.githubusercontent.com`

These hosts are used by the configured synchronization/update flow.

Subscription records are stored through `GM_setValue` and read through `GM_getValue`. The script also declares a storage-change listener so changes made through the userscript manager can be observed.

The configured Gist endpoint is an external resource. Its owner and contents are not controlled by the efem360 repository.

<a id="chapter-implementation-3"></a>

### Highlighting Behavior

When a channel link is encountered:

1. The script extracts available channel identifiers from the link or its surrounding page data.
2. It compares those values with the stored subscription records.
3. If a match is found, the link receives the green highlight style.
4. New links are processed as YouTube inserts more content.

The script changes link presentation only. It does not subscribe to channels, modify subscriptions or change the channel's actual name.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_xmlhttpRequest`, `GM_info` |
| Connected hosts | `gist.github.com`, `gist.githubusercontent.com` |
| Frame behavior | `@noframes` |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Abone Kanal Vurgulayıcı` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM_setValue`<br>`GM_getValue`<br>`GM_addValueChangeListener`<br>`GM_registerMenuCommand`<br>`GM_xmlhttpRequest`<br>`GM_info` |
| External connection permissions | `gist.github.com`<br>`gist.githubusercontent.com` |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `document.cookie`

Example DOM selectors: `ytd-channel-name #text`, `#channel-title #text`, `.yt-lockup-metadata-view-model__title`, `ytd-channel-name`, `ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, `, `ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead`, `ytd-channel-name #text, #channel-header-container #text, `, `ytd-subscribe-button-renderer button, `

#### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

External hosts authorized by metadata: `gist.github.com`<br>`gist.githubusercontent.com`.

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
| Cross-origin permission, `@connect` | `gist.github.com`, `gist.githubusercontent.com` |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Privacy and External Communication

- Subscription records are stored through the userscript manager.
- The script can communicate with the configured GitHub Gist hosts.
- The Gist synchronization destination is external to the efem360 repository.
- The script does not declare an efem360-owned subscription database.
- Review the configured Gist endpoint and its access model before using synchronization.

Do not assume that data synchronized to a Gist is private. GitHub Gist visibility and access depend on the configured resource and its permissions.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets `www.youtube.com` and excludes frames.

It depends on YouTube's current channel links and page renderers. Some pages may expose a channel ID, while others may expose only a handle or display name.

<a id="chapter-limits-2"></a>

### Limitations

1. **Identifier availability:** Highlighting requires channel data that can be extracted from the page.
2. **Name changes:** Display-name matching can become stale when a channel changes its name.
3. **External synchronization:** Gist availability and permissions affect synchronization.
4. **Third-party resource:** The configured Gist is not controlled by this repository.
5. **Renderer differences:** Search, comments, feeds and other page areas may expose channel links differently.
6. **No subscription changes:** The script only highlights; it does not subscribe or unsubscribe.
7. **No guarantee of complete matching:** Links without recognizable channel data may remain unhighlighted.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**No channels are highlighted**

- Confirm that subscription records have been synchronized.
- Check whether the current page exposes channel IDs, handles or names.
- Confirm that the userscript is enabled on YouTube.

**Gist synchronization fails**

- Check the userscript manager's `GM_xmlhttpRequest` permission.
- Confirm that the configured Gist is accessible.
- Review browser console and network errors.

**A channel is not highlighted after changing its name**

Check whether the stored record contains the current channel ID. Channel ID matching is preferred over display-name matching.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Load subscriptions and compare a subscribed channel link with an unrelated link. Check the highlight where the script recognizes a matching channel identifier. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and configured integration. It does not claim that the configured Gist, every channel identifier or every YouTube page renderer has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the matching priority explicit.
- Prefer channel IDs as stable identifiers.
- Review the configured Gist URL and permissions.
- Keep synchronization and update-check destinations documented.
- Verify storage-change listener behavior.
- Update this document when data formats, remote destinations or matching rules change.


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Subscribed-Channel-Highlighter.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### Upstream Attribution

The source includes an external update-check URL associated with the original subscribed-channel checker project. Review the source comments and license notices for applicable upstream attribution. The efem360-maintained userscript metadata identifies **Kemal Kalender** as author.

<a id="chapter-license-2"></a>

### License and Attribution

Maintained by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license and source notices for distribution terms.

<a id="chapter-license-3"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
