<div align="center">

# ✦ efem360 YouTube Show Commenter Names

### Display Channel Names Instead of @Handles

**A userscript that replaces supported commenter and live-chat handle labels with channel names when the required name data is already available in the page.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Show-Commenter-Names.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube increasingly displays channel handles such as `@handle` in comments and live chat. A handle is useful as a unique channel reference, but some users prefer to see the channel's display name in the conversation.

efem360 YouTube Show Commenter Names attempts to display the channel name instead of the handle on supported YouTube surfaces.

The script depends on channel-name information already exposed by the page. It does not query a separate channel directory or invent a name when the required data is unavailable.

## Supported Surfaces

The metadata includes:

- YouTube.
- YouTube Music.
- YouTube Studio.

The description also identifies supported live-chat contexts. Certain identity, persistence and embedded pages are explicitly excluded by the userscript metadata.

<a id="guide-features"></a>

## Main Features

- Detects supported commenter and chat author labels.
- Uses available channel-name data to replace handle presentation.
- Processes comments and live-chat entries added after page load.
- Observes DOM changes through a MutationObserver-based element watcher.
- Supports the listed YouTube, Music and Studio hosts.
- Avoids requiring an external channel-name API.

<a id="guide-implementation"></a>

## How It Works

1. The userscript starts after the document reaches the configured idle stage.
2. It observes the page for newly inserted elements.
3. It identifies supported author/handle elements.
4. It checks whether channel-name data is available in the current page context.
5. When a usable channel name is found, it updates the displayed label.
6. Newly rendered comments or chat entries are processed as the page changes.

The script changes the visible author label. It does not change the channel's actual handle or account identity.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Enable it on the supported YouTube hosts.
5. Open a comment or live-chat surface.

[Install / open the userscript source](./efem360-YouTube-Show-Commenter-Names.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `www.youtube.com`, `music.youtube.com`, `studio.youtube.com` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| Exclusions | Identity persistence pages, Studio frame and YouTube embeds |
| External API | None declared |
| Persistent storage | None documented |

## Privacy and Data Handling

- The script does not collect channel or account information.
- It does not send handles or names to a project-owned server.
- It does not declare an external channel lookup service.
- It uses information already available in the rendered page.
- It changes the displayed text of supported author labels.

## Compatibility

The userscript targets YouTube, YouTube Music and YouTube Studio. It excludes specific identity persistence pages, the Studio frame route and embedded YouTube players.

Its selectors and data extraction depend on the current comment, chat and author DOM structures. A page that exposes only a handle and no channel-name data cannot be converted reliably.

<a id="guide-limits"></a>

## Limitations

1. **Data availability:** A channel name must be present or derivable from data already exposed to the page.
2. **Surface variation:** Comments, live chat, Music and Studio may render author information differently.
3. **Website changes:** YouTube can change author elements, labels and DOM structure.
4. **Presentation only:** The script does not rename channels or change account identity.
5. **No external lookup:** It does not retrieve missing names from a separate service.
6. **Excluded pages:** The metadata excludes selected identity and embedded contexts.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**Handles remain visible**

- Confirm that the current page is one of the supported hosts.
- Check whether the page exposes the channel display name.
- Reload the page after enabling the script.
- Inspect whether YouTube changed the author element structure.

**Some comments show channel names and others do not**

The script can only replace labels when usable channel-name data is available. Different YouTube surfaces may expose different information.

**Names change back after scrolling**

Newly inserted content should be observed. If YouTube changes its renderer or inserts author elements in a different structure, the watcher may need an update.

## Development and Maintenance

When updating the script:

- Preserve the distinction between handle and display name.
- Do not infer a channel name from unrelated text.
- Recheck the supported host and exclusion list.
- Verify that the MutationObserver does not repeatedly rewrite already processed labels.
- Update this document when new surfaces or data sources are supported.

## Verification Status

This document reflects the current metadata and documented behavior. It does not claim live verification across every YouTube, Music, Studio or live-chat renderer.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version for replacing supported @handle labels with available channel names. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`

Example DOM selectors: `#author-name`, `#banner-text .bold`, `span`, `#before-content-buttons > :last-child .ytSpecButtonShapeNextButtonTextContent`, `#author-name-v2`, `#message .bold`, `#text`, `.author-text`

### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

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

- [Userscript source](./efem360-YouTube-Show-Commenter-Names.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
