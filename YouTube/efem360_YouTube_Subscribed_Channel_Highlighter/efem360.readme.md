<div align="center">

# ✦ efem360 YouTube Subscribed Channel Highlighter

### Highlight Channels You Already Follow

**A userscript that tracks subscribed channels by channel ID, username and channel name, then highlights matching channel links in green across YouTube pages.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Maintained by Kemal Kalender · efem360**

</div>

---

## Overview

When browsing YouTube feeds, search results or comments, it is not always easy to recognize whether a channel is already subscribed.

efem360 YouTube Subscribed Channel Highlighter maintains subscription records and highlights matching channel links in green. It can identify channels using channel IDs, usernames and channel names, with channel ID as the preferred identifier.

The source includes synchronization through GitHub Gist and a userscript menu interface. Review the configured Gist source and permissions before enabling synchronization.

## Main Features

- Tracks subscribed channels using channel IDs.
- Supports username and channel-name matching as secondary identifiers.
- Highlights matching channel links in green.
- Stores subscription records in userscript manager storage.
- Provides menu commands for synchronization and management.
- Supports GitHub Gist synchronization.
- Listens for userscript storage changes.
- Scans channel links in dynamically updated YouTube pages.
- Includes update-check logic in the source.

## Matching Priority

The script supports multiple identifiers:

1. Channel ID.
2. Username/handle.
3. Channel display name.

Channel ID is the preferred matching key because display names and handles can change or may not be unique in all contexts.

When a page does not expose usable channel information, the link cannot be reliably highlighted.

## Synchronization

The source declares access to:

- `gist.github.com`
- `gist.githubusercontent.com`

These hosts are used by the configured synchronization/update flow.

Subscription records are stored through `GM_setValue` and read through `GM_getValue`. The script also declares a storage-change listener so changes made through the userscript manager can be observed.

The configured Gist endpoint is an external resource. Its owner and contents are not controlled by the efem360 repository.

## Highlighting Behavior

When a channel link is encountered:

1. The script extracts available channel identifiers from the link or its surrounding page data.
2. It compares those values with the stored subscription records.
3. If a match is found, the link receives the green highlight style.
4. New links are processed as YouTube inserts more content.

The script changes link presentation only. It does not subscribe to channels, modify subscriptions or change the channel's actual name.

## Installation

1. Install and enable a userscript manager that supports the declared GM APIs.
2. Open the source file below.
3. Add the userscript to the manager.
4. Approve the declared Gist connection permissions.
5. Use the userscript menu to synchronize subscription records.

[Install / open the userscript source](./efem360-YouTube-Subscribed-Channel-Highlighter.js)

## Metadata and Runtime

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

## Privacy and External Communication

- Subscription records are stored through the userscript manager.
- The script can communicate with the configured GitHub Gist hosts.
- The Gist synchronization destination is external to the efem360 repository.
- The script does not declare an efem360-owned subscription database.
- Review the configured Gist endpoint and its access model before using synchronization.

Do not assume that data synchronized to a Gist is private. GitHub Gist visibility and access depend on the configured resource and its permissions.

## Compatibility

The script targets `www.youtube.com` and excludes frames.

It depends on YouTube's current channel links and page renderers. Some pages may expose a channel ID, while others may expose only a handle or display name.

## Limitations

1. **Identifier availability:** Highlighting requires channel data that can be extracted from the page.
2. **Name changes:** Display-name matching can become stale when a channel changes its name.
3. **External synchronization:** Gist availability and permissions affect synchronization.
4. **Third-party resource:** The configured Gist is not controlled by this repository.
5. **Renderer differences:** Search, comments, feeds and other page areas may expose channel links differently.
6. **No subscription changes:** The script only highlights; it does not subscribe or unsubscribe.
7. **No guarantee of complete matching:** Links without recognizable channel data may remain unhighlighted.

## Troubleshooting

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

## Development and Maintenance

When updating this script:

- Keep the matching priority explicit.
- Prefer channel IDs as stable identifiers.
- Review the configured Gist URL and permissions.
- Keep synchronization and update-check destinations documented.
- Verify storage-change listener behavior.
- Update this document when data formats, remote destinations or matching rules change.

## Verification Status

This document reflects the current source metadata and configured integration. It does not claim that the configured Gist, every channel identifier or every YouTube page renderer has been tested live.

## Upstream Attribution

The source includes an external update-check URL associated with the original subscribed-channel checker project. Review the source comments and license notices for applicable upstream attribution. The efem360-maintained userscript metadata identifies **Kemal Kalender** as author.

## License and Attribution

Maintained by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license and source notices for distribution terms.

## Project Links

- [Userscript source](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
