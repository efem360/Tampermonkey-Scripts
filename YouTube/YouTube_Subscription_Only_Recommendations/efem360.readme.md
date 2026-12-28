<div align="center">

# ✦ efem360 YouTube Subscription-Only Recommendations

### Restrict YouTube Feeds to Channels You Follow

**A userscript that synchronizes YouTube subscription records and filters supported recommendations so that only subscribed channels remain visible when the mode is enabled.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./YouTube-Subscription-Only-Recommendations.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube recommendation feeds combine videos from subscribed channels with videos selected through broader recommendation signals. Manually removing unwanted channels from each feed is repetitive.

efem360 YouTube Subscription-Only Recommendations keeps a local subscription map and uses it to filter supported video cards. When subscribed-only mode is enabled, cards that do not match a stored subscription are removed from the visible feed according to the script's current rules.

The script does not modify the actual subscription list or account relationships.

<a id="guide-features"></a>

## Main Features

- Synchronizes channel records from the user's YouTube subscriptions.
- Stores subscription records through userscript manager storage.
- Maintains an in-memory map for channel matching.
- Filters supported YouTube recommendation feeds.
- Provides a subscribed-only mode.
- Allows the user to turn filtering off and restore the regular feed.
- Uses a MutationObserver to process newly inserted cards.
- Includes a predefined allowlist for selected YouTube system channels.

## Subscription Synchronization

The initial synchronization requires access to the user's YouTube subscriptions page.

The script reads channel records from the page and stores them through `GM_setValue`. Saved records are loaded with `GM_getValue` and converted into a map used by the feed matcher.

Channel IDs are preferred because channel names may change or may be shared by different channels.

## Filtering Workflow

1. Open the YouTube subscriptions page.
2. Run the synchronization control provided by the script.
3. The script stores the retrieved channel records.
4. Enable subscribed-only mode using the added control.
5. Supported recommendation cards are checked against the stored channel map.
6. Cards without a matching subscribed channel are filtered according to the current implementation.
7. Disable the mode to return to the regular feed behavior.

## Dynamic Page Handling

YouTube uses a single-page application and loads additional cards as the user scrolls.

The script uses a MutationObserver to detect newly inserted page content and process eligible video cards. It also relies on the current renderer structure and channel metadata exposed by each card.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Open YouTube and visit the subscriptions page.
5. Synchronize the subscription list.
6. Enable subscribed-only mode on supported recommendation surfaces.

[Install / open the userscript source](./YouTube-Subscription-Only-Recommendations.js)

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

- Subscription records are stored locally through the userscript manager.
- The script does not declare a project-owned cloud subscription database.
- It does not declare an external Gist synchronization endpoint.
- Feed matching is performed in the browser.
- The initial data source is the signed-in user's YouTube subscriptions page.

Subscription records are account-related information. Protect the userscript manager profile and review any manager-level storage synchronization before using it on a shared browser profile.

## Compatibility

The script targets YouTube web and no-cookie host patterns.

It depends on the current subscriptions page, video-card renderers and channel identifiers exposed by YouTube. Cards with missing or changed channel metadata may not be classified correctly.

<a id="guide-limits"></a>

## Limitations

1. **Initial sync required:** Filtering accuracy depends on a current subscription list.
2. **Channel metadata required:** Cards without recognizable channel information may not match.
3. **Renderer changes:** YouTube can change the card structures used by recommendations.
4. **Dynamic loading:** Newly inserted cards must be detected by the observer.
5. **No account modification:** The script does not subscribe or unsubscribe.
6. **System-channel exceptions:** Selected YouTube system channels may be handled through a predefined allowlist.
7. **No remote backup:** Subscription data is not backed up to an efem360 service.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No recommendations remain**

- Synchronize the subscription list again.
- Check whether the current cards expose channel IDs.
- Turn subscribed-only mode off to confirm that YouTube's feed is loading normally.

**Unsubscribed channels remain**

The card may not expose a channel ID or may be covered by the system-channel allowlist.

**The filter stops after scrolling**

YouTube may have changed the renderer used for newly loaded cards. Recheck the MutationObserver and channel extraction logic.

## Development and Maintenance

When updating this script:

- Keep storage keys and subscription record structure consistent.
- Prefer channel IDs over display-name matching.
- Review system-channel exceptions.
- Test initial synchronization separately from feed filtering.
- Verify the home and recommendation surfaces independently.
- Update this document when supported feeds or synchronization behavior changes.

## Verification Status

This document reflects the current source metadata and documented behavior. It does not claim live verification across every YouTube feed renderer or subscription account.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented subscription synchronization and subscribed-only recommendation filtering. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. See the repository license for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Önerilerini Yalnızca Abone Olunan Kanallarla Sınırla` |
| Version | `1.0.0` |
| Matched URLs | `*://*.youtube.com/*`<br>`*://*.youtube-nocookie.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM_setValue`<br>`GM_getValue`<br>`unsafeWindow` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Subscription_Only_Recommendations` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js` |

### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `XMLHttpRequest`, `setInterval`, `setTimeout`, `GM storage APIs`, `unsafeWindow`

Example DOM selectors found in the source: `a[href]`, `ytd-channel-renderer, ytd-grid-channel-renderer`, `#channel-title, ytd-channel-name #text, #text.ytd-channel-name`, `ytd-guide-section-renderer`, `ytd-guide-entry-renderer a#endpoint`, `.title`, `ytd-watch-metadata #owner, ytd-video-owner-renderer`, `ytd-subscribe-button-renderer, yt-subscribe-button-view-model`

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

### Storage, Network, and Dependencies

Literal storage keys found in the source: `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`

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

- [Userscript source](./YouTube-Subscription-Only-Recommendations.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
