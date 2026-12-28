<div align="center">

# ✦ efem360 YouTube Subscribed Channel Tracker

### Track Subscriptions and Highlight Matching Channel Links

**A userscript that stores subscribed-channel records, prioritizes channel IDs and highlights matching YouTube channel links in green, with Gist synchronization support.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-36.19?style=for-the-badge)](./YouTube-Subscribed-Channel-Tracker.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Maintained by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube pages contain channel links across feeds, search results, comments and other surfaces. It can be difficult to identify subscribed channels immediately when the same page also displays channels the user does not follow.

efem360 YouTube Subscribed Channel Tracker keeps subscription records and highlights matching channel links in green. Channel IDs are the preferred identity key; other channel identity and name information can be used where available.

The source includes userscript-menu operations, storage synchronization and a configured GitHub Gist integration.

<a id="guide-features"></a>

## Main Features

- Maintains a record of subscribed channels.
- Uses channel IDs as the preferred identity key.
- Uses available identity and name data as secondary matching information.
- Highlights matching channel links in green.
- Stores records through userscript manager storage.
- Provides menu commands for record creation and synchronization.
- Supports GitHub Gist communication.
- Observes dynamic YouTube page changes.
- Includes a configured external update-check URL.

## Channel Identity

Channel ID is preferred because it is more stable than a display name.

The script may also use username/handle or channel-name information when it is available. These values can change or may not be unique, so they should not replace a valid channel ID when one is present.

If a page exposes no recognizable channel identity, the script cannot reliably determine whether the channel is subscribed.

## Subscription Records and Synchronization

The source uses the userscript manager's value storage functions:

- `GM_getValue` reads saved subscription records.
- `GM_setValue` stores updated records.
- `GM_addValueChangeListener` observes storage changes.
- `GM_registerMenuCommand` exposes management commands.

The source also declares `GM_xmlhttpRequest` and connections to GitHub Gist hosts for synchronization/update-related operations.

The configured Gist and update-check URL are external resources. They are not hosted or controlled by the efem360 repository.

## Highlighting Behavior

When a channel link is found:

1. The script extracts channel identity information from the link or its surrounding page structure.
2. It compares the available values with the saved subscription records.
3. A matching channel link receives a green visual highlight.
4. Dynamically inserted links are processed as YouTube updates the page.

The script does not change the subscription relationship itself. It only marks matching links visually.

## Installation and Initial Setup

1. Install and enable a userscript manager that supports the declared GM APIs.
2. Open the source file below.
3. Add the userscript to your manager.
4. Review the configured Gist connection and update-check destination.
5. Use the userscript menu commands to create or synchronize subscription records.

[Install / open the userscript source](./YouTube-Subscribed-Channel-Tracker.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `36.19` |
| Execution timing | `document-idle` |
| Grants | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_xmlhttpRequest`, `GM_info` |
| Connected hosts | `gist.github.com`, `gist.githubusercontent.com` |
| Frame behavior | `@noframes` |
| Persistent storage | Userscript manager storage |
| License | GPL-3.0 |

## Privacy and External Communication

- Subscription records are stored through the userscript manager.
- The script can communicate with the configured GitHub Gist hosts.
- The Gist resource is external to the efem360 repository.
- The configured update-check URL is also external.
- Review the remote resource's visibility and access settings before synchronizing.

A GitHub Gist should not be assumed private merely because it is used as a synchronization destination. The actual visibility and access model depend on the configured Gist.

## Compatibility

The script targets `www.youtube.com` and excludes frames.

It depends on YouTube's current channel links and DOM renderers. Search, feed, comments and other page areas may expose different identity data.

<a id="guide-limits"></a>

## Limitations

1. **Channel ID preferred:** Matching is less reliable when only names or handles are available.
2. **External Gist:** Synchronization depends on the configured third-party resource.
3. **Update-check dependency:** The source includes an external update-check URL.
4. **DOM changes:** YouTube can change channel-link markup.
5. **No subscription modification:** The script does not subscribe or unsubscribe.
6. **Storage dependency:** Saved records depend on the userscript manager's storage.
7. **Incomplete identity data:** Links without recognizable channel information may remain unhighlighted.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**No channel links are highlighted**

- Confirm that subscription records exist in userscript storage.
- Run the available synchronization command.
- Check whether the current page exposes channel IDs or other identity data.

**Gist synchronization fails**

- Check the `GM_xmlhttpRequest` permission.
- Verify access to the configured Gist hosts.
- Review the remote Gist's current availability and visibility.

**A channel with a changed name is not matched**

Use the channel ID as the stable reference. Display-name-only records may become stale after a rename.

## Development and Maintenance

When updating this script:

- Preserve channel ID as the primary identity key.
- Keep storage record structure consistent.
- Review the Gist and update-check destinations.
- Keep all external communication documented.
- Verify the storage-change listener after manager updates.
- Update this document when matching, synchronization or remote-source behavior changes.

## Verification Status

This document reflects the current source metadata and configured integrations. It does not claim that the external Gist, every channel record or every YouTube renderer has been tested live.

## Upstream Attribution

The source contains an external update-check URL associated with an earlier subscribed-channel checker implementation. Review source comments and license notices for upstream attribution. The userscript metadata in this repository identifies **Kemal Kalender** as author.

## License and Attribution

Maintained by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license and source notices for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Abone Olunan Kanal Denetleyicisi` |
| Version | `36.19` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM_setValue`<br>`GM_getValue`<br>`GM_addValueChangeListener`<br>`GM_registerMenuCommand`<br>`GM_xmlhttpRequest`<br>`GM_info` |
| External connection permissions | `gist.github.com`<br>`gist.githubusercontent.com` |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Subscribed_Channel_Tracker` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscribed_Channel_Tracker/YouTube-Subscribed-Channel-Tracker.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscribed_Channel_Tracker/YouTube-Subscribed-Channel-Tracker.js` |

### Browser APIs Used in the Source

- `MutationObserver`
- `fetch`
- `setInterval`
- `setTimeout`
- `GM storage APIs`
- `document.cookie`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

### DOM Integration Points

- `ytd-channel-name #text`
- `#channel-title #text`
- `.yt-lockup-metadata-view-model__title`
- `ytd-channel-name`
- `ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, `
- `ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead`
- `ytd-channel-name #text, #channel-header-container #text, `
- `ytd-subscribe-button-renderer button, `

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

External hosts authorized in metadata: `gist.github.com`, `gist.githubusercontent.com`.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./YouTube-Subscribed-Channel-Tracker.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
