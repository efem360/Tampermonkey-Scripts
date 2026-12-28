<div align="center">

# ✦ efem360 YouTube Subscription Feed Filter

### Show Videos from Subscribed Channels Only

**A userscript that filters supported YouTube home, recommendation and Explore feeds against the user's subscription list, with synchronization and a subscribed-only mode.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Subscription-Feed-Filter.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube's home page, Explore feed and watch recommendations can include videos from channels that the user has not subscribed to.

efem360 YouTube Subscription Feed Filter maintains a local representation of the user's subscriptions and uses it to filter supported feeds. When subscribed-only mode is enabled, video cards that cannot be matched to the subscription list are excluded from the visible feed according to the current implementation.

The script does not change the user's actual subscriptions or unsubscribe from channels.

<a id="guide-features"></a>

## Main Features

- Synchronizes subscription data from the user's YouTube subscriptions page.
- Stores subscription records through userscript manager storage.
- Builds an in-memory channel map for feed comparisons.
- Filters supported home-page video cards.
- Filters supported recommendation cards.
- Filters supported Explore feed items.
- Provides a subscribed-only mode that can be enabled or disabled.
- Handles YouTube's dynamic page updates.
- Includes a system-channel allowlist for selected YouTube service channels.

## Subscription Data

The script uses channel information from the user's YouTube subscription list.

The source maintains a map of subscription records and uses channel identifiers when comparing feed cards. Channel ID matching is more reliable than comparing display names because channel names are not guaranteed to be unique.

The initial synchronization requires the user to be able to open the YouTube subscriptions page.

## Filtering Behavior

When subscribed-only mode is disabled, the script does not apply the subscribed-channel restriction.

When enabled, the script checks supported video cards against the stored subscription map. Cards that cannot be matched to a subscribed channel are filtered according to the source's current rules.

Selected system/service channels are handled through a predefined allowlist so they are not treated as ordinary unsubscribed creators.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts after document idle.
2. It loads the saved subscription data through `GM_getValue`.
3. It creates an in-memory map for channel matching.
4. The subscription synchronization flow reads channel records from YouTube's subscriptions interface.
5. The updated records are saved through `GM_setValue`.
6. Feed cards are inspected for channel identifiers and compared with the map.
7. The subscribed-only mode controls whether non-matching cards are filtered.

## Installation and Initial Setup

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Open YouTube and visit the subscriptions page.
5. Run the subscription synchronization flow provided by the script.
6. Enable subscribed-only mode on supported feeds.

[Install / open the userscript source](./efem360-YouTube-Subscription-Feed-Filter.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube web domains and YouTube no-cookie host patterns |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `GM_setValue`, `GM_getValue`, `unsafeWindow` |
| External API | None declared |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0 |

## Privacy and Data Handling

- Subscription records are stored through the userscript manager.
- The script does not send the subscription list to an efem360 server.
- It does not declare a third-party subscription-sync service.
- Channel matching is performed locally in the page.
- The source uses YouTube's own subscription page as the initial data source.

Subscription information is sensitive account context. Keep the userscript manager profile protected and review any storage synchronization provided by that manager.

## Compatibility

The script targets YouTube and YouTube no-cookie host patterns.

It depends on the current subscriptions page structure and the channel information exposed in supported video-card renderers. A card without usable channel data may not be classified correctly.

<a id="guide-limits"></a>

## Limitations

1. **Initial synchronization:** The subscription list must be synchronized before subscribed-only filtering can be accurate.
2. **Channel metadata:** Cards without channel identifiers may not be matched.
3. **Renderer differences:** Home, Explore and recommendation cards can expose different channel structures.
4. **Dynamic content:** YouTube may add or replace cards after initial load.
5. **No subscription modification:** The script does not subscribe or unsubscribe on the user's behalf.
6. **System-channel allowlist:** Predefined system channels may be treated differently from ordinary channels.
7. **No server backup:** The script does not provide a project-owned cloud backup of subscription data.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No videos are shown in subscribed-only mode**

- Confirm that the subscription list has been synchronized.
- Check whether the current feed cards expose channel data.
- Temporarily disable the filter to confirm that the feed itself is loading.

**Unsubscribed channels remain visible**

The card may not expose a channel identifier recognized by the current matcher, or it may be included in the system-channel allowlist.

**The filter stops after scrolling**

YouTube may have changed the renderer used for newly loaded cards. Recheck the page observer and channel extraction selectors.

## Development and Maintenance

When updating this script:

- Keep the subscription storage format and channel map synchronized.
- Prefer channel IDs over display names.
- Keep system-channel exceptions explicit.
- Recheck subscription-page extraction after YouTube UI changes.
- Verify filtering separately for home, Explore and recommendations.
- Update this document when new feed surfaces or storage behavior are added.

## Verification Status

This document reflects the current source metadata and described filtering model. It does not claim that every feed renderer or subscription state has been tested live.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented subscribed-channel feed filtering and subscription synchronization. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `XMLHttpRequest`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `unsafeWindow`

Example DOM selectors: `a[href]`, `ytd-channel-renderer, ytd-grid-channel-renderer`, `#channel-title, ytd-channel-name #text, #text.ytd-channel-name`, `ytd-guide-section-renderer`, `ytd-guide-entry-renderer a#endpoint`, `.title`, `ytd-watch-metadata #owner, ytd-video-owner-renderer`, `ytd-subscribe-button-renderer, yt-subscribe-button-view-model`

### Storage, Network, and Dependencies

Literal storage keys: `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`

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

- [Userscript source](./efem360-YouTube-Subscription-Feed-Filter.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
