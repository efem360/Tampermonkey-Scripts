<div align="center">

# ✦ efem360 YouTube User Blocker

### Hide Videos and Comments from Selected Channels

**A userscript that hides content from blacklisted channels, supports a whitelist for exceptions and provides a separate Shorts-filtering option.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-User-Blocker.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation and Setup](#guide-installation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube can show videos and comments from channels that a viewer does not want to see. Hiding each item individually does not provide a consistent channel-level filter.

efem360 YouTube User Blocker maintains blacklist and whitelist records and uses them to hide matching video cards and comments. It also provides a separate option for hiding Shorts.

The script changes the visible page content. It does not block a channel at the YouTube account level, modify subscriptions or prevent the channel from uploading content.

<a id="guide-features"></a>

## Main Features

- Maintains a blacklist of channels/users.
- Maintains a whitelist for exceptions.
- Hides video cards from blacklisted channels.
- Hides comments authored by blacklisted channels.
- Provides a separate Shorts-hiding option.
- Stores list and option data through userscript manager storage.
- Observes dynamically inserted YouTube content.
- Uses a GM compatibility wrapper for supported storage and notification APIs.
- Excludes embedded players and live-chat pages.

## Blacklist and Whitelist

### Blacklist

Channels or users added to the blacklist are treated as blocked content sources. Matching videos and comments are hidden when the relevant channel/author information is available.

### Whitelist

The whitelist provides exceptions. A channel included in the whitelist is intended to remain visible even when a matching blacklist entry would otherwise hide it.

The exact priority between list entries follows the current source implementation. Keep the two lists separate when managing them.

## Shorts Filtering

The script includes a separate Shorts-hiding option.

This option is distinct from channel blacklist matching. It allows the user to control Shorts visibility independently of whether a channel is blacklisted.

## Matching and Dynamic Content

The script compares available channel/author information from YouTube page elements against stored list records.

YouTube loads and replaces content dynamically. The script observes page changes and processes newly inserted elements so that filtering can continue while scrolling and navigating.

Matching depends on the channel information exposed by the current renderer. A card or comment without usable author data may not be classified.

## Storage and GM API Compatibility

The userscript declares both legacy and modern GM-style APIs for value storage and notifications.

The source includes an internal compatibility wrapper that maps legacy functions to the modern `GM` object when necessary.

Stored lists and options are kept through userscript manager storage. They are not stored in an efem360 cloud database.

<a id="guide-installation"></a>

## Installation and Setup

1. Install and enable a userscript manager that supports the declared GM storage and notification APIs.
2. Open the source file below.
3. Add the userscript to the manager.
4. Open YouTube.
5. Use the script's menu/interface to add channels to the blacklist or whitelist.
6. Configure Shorts filtering separately.

[Install / open the userscript source](./efem360-YouTube-User-Blocker.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Exclusions | YouTube embedded players and live-chat pages |
| Version | `1.0.0` |
| Execution timing | `document-end` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_notification`, `GM.getValue`, `GM.setValue`, `GM.notification` |
| External API | None declared |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0 |

## Privacy and Data Handling

- Blacklist and whitelist entries are stored through the userscript manager.
- The script does not declare a project-owned list synchronization service.
- It does not send channel lists to an efem360 server.
- It does not declare an external channel lookup API.
- Filtering is performed locally against information rendered by YouTube.

The lists may reveal personal content preferences. Protect the userscript manager profile, especially on shared browser profiles.

## Compatibility

The script targets `www.youtube.com` and excludes embedded player and live-chat pages.

It depends on YouTube's current video-card, comment-author and Shorts renderer structures. Changes to DOM selectors or author metadata may affect filtering.

<a id="guide-limits"></a>

## Limitations

1. **Channel data required:** Matching depends on usable channel or author information.
2. **DOM dependency:** YouTube may change video cards, comments or Shorts structures.
3. **Visual filtering only:** Hiding an element does not block the channel at account level.
4. **Whitelist priority:** Exceptions depend on the current source's matching order.
5. **Shorts are separate:** Shorts filtering is a distinct option from the channel blacklist.
6. **No server synchronization:** The current implementation stores lists through the userscript manager.
7. **Excluded contexts:** Embedded player and live-chat pages are not targeted.

<a id="guide-troubleshooting"></a>

## Troubleshooting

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

## Development and Maintenance

When updating this script:

- Keep blacklist and whitelist data structures distinct.
- Preserve the intended exception priority.
- Test video-card, comment and Shorts filtering separately.
- Keep the legacy/modern GM API wrapper aligned with supported managers.
- Recheck exclusions for embeds and live chat.
- Update this document when list matching, storage or filtering behavior changes.

## Verification Status

This document reflects the current source metadata and documented behavior. It does not claim live verification across every YouTube renderer, channel identity format or userscript manager.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented blacklist, whitelist, comment/video filtering and separate Shorts option. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Kullanıcı Engelleyici` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Execution stage | `document-end` |
| Grants | `GM_getValue`<br>`GM_setValue`<br>`GM_notification`<br>`GM.getValue`<br>`GM.setValue`<br>`GM.notification` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_User_Blocker` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js` |

### Browser APIs and DOM Integration

APIs found in source: `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `trustedTypes`

Example DOM selectors: `.byu-add`

### Storage, Network, and Dependencies

Literal storage keys: `byuver`, `sep`, `timer`, `hidecomments`, `enablepause`, `enableadd`, `hideshorts`, `videoowner`, `savedblocks`, `savedwhites`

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

- [Userscript source](./efem360-YouTube-User-Blocker.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
