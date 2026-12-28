<div align="center">

# ✦ efem360 YouTube Subscription Feed Filter

**A userscript that filters supported YouTube home, recommendation and Explore feeds against the user's subscription list, with synchronization and a subscribed-only mode.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Subscription-Feed-Filter.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Subscription Data](#chapter-implementation-1)
  - [Filtering Behavior](#chapter-implementation-2)
  - [How It Works](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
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

YouTube's home page, Explore feed and watch recommendations can include videos from channels that the user has not subscribed to.

efem360 YouTube Subscription Feed Filter maintains a local representation of the user's subscriptions and uses it to filter supported feeds. When subscribed-only mode is enabled, video cards that cannot be matched to the subscription list are excluded from the visible feed according to the current implementation.

The script does not change the user's actual subscriptions or unsubscribe from channels.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Synchronizes subscription data from the user's YouTube subscriptions page.
- Stores subscription records through userscript manager storage.
- Builds an in-memory channel map for feed comparisons.
- Filters supported home-page video cards.
- Filters supported recommendation cards.
- Filters supported Explore feed items.
- Provides a subscribed-only mode that can be enabled or disabled.
- Handles YouTube's dynamic page updates.
- Includes a system-channel allowlist for selected YouTube service channels.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://*.youtube.com/*`, `*://*.youtube-nocookie.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `GM_setValue`, `GM_getValue`, `unsafeWindow` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Subscription-Feed-Filter.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.

<a id="chapter-installation-1"></a>

### Installation and Initial Setup

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Open YouTube and visit the subscriptions page.
5. Run the subscription synchronization flow provided by the script.
6. Enable subscribed-only mode on supported feeds.

[Install / open the userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Synchronize subscriptions and compare known channels on the home and watch pages.
2. **Expected result.** Check which cards stay visible on each supported surface.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Subscription Data

The script uses channel information from the user's YouTube subscription list.

The source maintains a map of subscription records and uses channel identifiers when comparing feed cards. Channel ID matching is more reliable than comparing display names because channel names are not guaranteed to be unique.

The initial synchronization requires the user to be able to open the YouTube subscriptions page.

<a id="chapter-implementation-2"></a>

### Filtering Behavior

When subscribed-only mode is disabled, the script does not apply the subscribed-channel restriction.

When enabled, the script checks supported video cards against the stored subscription map. Cards that cannot be matched to a subscribed channel are filtered according to the source's current rules.

Selected system/service channels are handled through a predefined allowlist so they are not treated as ordinary unsubscribed creators.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript starts after document idle.
2. It loads the saved subscription data through `GM_getValue`.
3. It creates an in-memory map for channel matching.
4. The subscription synchronization flow reads channel records from YouTube's subscriptions interface.
5. The updated records are saved through `GM_setValue`.
6. Feed cards are inspected for channel identifiers and compared with the map.
7. The subscribed-only mode controls whether non-matching cards are filtered.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube web domains and YouTube no-cookie host patterns |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `GM_setValue`, `GM_getValue`, `unsafeWindow` |
| External API | None declared |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Abonelik Filtresi` |
| Version | `1.0.0` |
| Matched URLs | `*://*.youtube.com/*`<br>`*://*.youtube-nocookie.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM_setValue`<br>`GM_getValue`<br>`unsafeWindow` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Subscription_Feed_Filter` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `XMLHttpRequest`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `unsafeWindow`

Example DOM selectors: `a[href]`, `ytd-channel-renderer, ytd-grid-channel-renderer`, `#channel-title, ytd-channel-name #text, #text.ytd-channel-name`, `ytd-guide-section-renderer`, `ytd-guide-entry-renderer a#endpoint`, `.title`, `ytd-watch-metadata #owner, ytd-video-owner-renderer`, `ytd-subscribe-button-renderer, yt-subscribe-button-view-model`

#### Storage, Network, and Dependencies

Literal storage keys: `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`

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

- Subscription records are stored through the userscript manager.
- The script does not send the subscription list to an efem360 server.
- It does not declare a third-party subscription-sync service.
- Channel matching is performed locally in the page.
- The source uses YouTube's own subscription page as the initial data source.

Subscription information is sensitive account context. Keep the userscript manager profile protected and review any storage synchronization provided by that manager.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets YouTube and YouTube no-cookie host patterns.

It depends on the current subscriptions page structure and the channel information exposed in supported video-card renderers. A card without usable channel data may not be classified correctly.

<a id="chapter-limits-2"></a>

### Limitations

1. **Initial synchronization:** The subscription list must be synchronized before subscribed-only filtering can be accurate.
2. **Channel metadata:** Cards without channel identifiers may not be matched.
3. **Renderer differences:** Home, Explore and recommendation cards can expose different channel structures.
4. **Dynamic content:** YouTube may add or replace cards after initial load.
5. **No subscription modification:** The script does not subscribe or unsubscribe on the user's behalf.
6. **System-channel allowlist:** Predefined system channels may be treated differently from ordinary channels.
7. **No server backup:** The script does not provide a project-owned cloud backup of subscription data.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**No videos are shown in subscribed-only mode**

- Confirm that the subscription list has been synchronized.
- Check whether the current feed cards expose channel data.
- Temporarily disable the filter to confirm that the feed itself is loading.

**Unsubscribed channels remain visible**

The card may not expose a channel identifier recognized by the current matcher, or it may be included in the system-channel allowlist.

**The filter stops after scrolling**

YouTube may have changed the renderer used for newly loaded cards. Recheck the page observer and channel extraction selectors.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Synchronize subscriptions and compare known channels on the home and watch pages. Check which cards stay visible on each supported surface. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and described filtering model. It does not claim that every feed renderer or subscription state has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the subscription storage format and channel map synchronized.
- Prefer channel IDs over display names.
- Keep system-channel exceptions explicit.
- Recheck subscription-page extraction after YouTube UI changes.
- Verify filtering separately for home, Explore and recommendations.
- Update this document when new feed surfaces or storage behavior are added.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented subscribed-channel feed filtering and subscription synchronization. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Subscription-Feed-Filter.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Subscription-Feed-Filter.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
