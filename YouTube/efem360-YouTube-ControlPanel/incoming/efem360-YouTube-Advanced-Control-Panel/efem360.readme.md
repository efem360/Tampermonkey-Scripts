<div align="center">

# ✦ efem360 YouTube Advanced Control Panel

### A Large Collection of Independent YouTube Interface and Playback Plugins

**A standalone userscript that adds a configurable control panel with approximately 80 feature plugins for comments, descriptions, navigation, thumbnails, the player, playlists and page layout.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Advanced-Control-Panel.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Installation](#guide-installation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

efem360 YouTube Advanced Control Panel is a standalone userscript that groups a broad set of YouTube interface and playback adjustments into a configurable plugin panel.

The source registers a large collection of plugins. Each plugin has its own identifier, title, page scope and runtime logic. Users can configure the available options through the panel rather than installing every feature as a separate script.

This is an extensive, third-party-derived plugin collection maintained under the efem360 metadata. It is not the same project or codebase as the separate efem360 YouTube Control Center / Master Hub.

## Feature Groups

The current source contains approximately 80 plugin entries. The main groups include:

### Comments and Description

- Sort comments by engagement.
- Open comments or descriptions in popup/modal panels.
- Expand or collapse comments.
- Change avatar shape.
- Hide comments or selected metadata.
- Expand descriptions.
- Prevent timestamp clicks from scrolling the page to the top.
- Retrieve comment threads and replies through YouTube API requests.

The comment retrieval feature can use a personal YouTube Data API key. The source warns that requests without a personal key are subject to a 500-comment limit.

### Channel and Navigation

- Clear or control selected redirect links.
- Show channel video counts.
- Format video publication dates.
- Change the default channel tab.
- Add channel RSS links.
- Redirect the home page to subscriptions.
- Collapse the navigation panel.
- Open selected embedded videos in a popup.
- Move selected page areas into the sidebar.

### Search and Thumbnail Controls

- Search filters.
- Block thumbnails by title.
- Hide selected thumbnails or pages.
- Mark watched thumbnails.
- Normalize thumbnail title capitalization.
- Control thumbnail grid count.
- Stop thumbnail preview playback on hover.
- Filter selected channels and content.

### Player and Playback

- Adjust player layout and aspect ratio.
- Keep player shortcuts active.
- Jump by time or chapter.
- Change progress-bar appearance.
- Hide selected player controls.
- Add loop controls.
- Display remaining time or live duration.
- Adjust volume and playback speed.
- Remember playback position.
- Set video quality.
- Pin the player while scrolling.
- Pause playback when switching tabs.
- Control theater mode and fullscreen scrolling.
- Adjust subtitle appearance.

### Playlist and Related Content

- Collapse the playlist.
- Extend playlist length.
- Add autoplay controls.
- Reverse playlist order.
- Display playlist duration.
- Collapse related videos.

### Additional Integrations

- Return YouTube Dislike display.
- SponsorBlock integration.
- Transcript access.
- Region availability/unblock helpers.
- Selected content-warning handling.

Availability and behavior vary by plugin and the current YouTube page type. The source's plugin definitions are authoritative.

## Plugin Architecture

Each plugin is registered with an identifier, title, description, supported page context and runtime function.

The panel reads the plugin definitions and user settings, then starts the selected plugin logic on supported pages.

The script uses YouTube's dynamic page lifecycle and a MutationObserver-based helper layer to detect page transitions and newly available elements.

## API Keys and External Resources

Some features use YouTube API requests. The comment sorting/modal feature can use a personal YouTube Data API key configured through the panel.

The userscript also matches an external options page at `raingart.github.io/options.html` and declares resource, tab-opening and notification APIs. Review the current source and any remote resource handling before enabling the script.

Do not place a private API key in a public issue, repository commit or screenshot.

## Supported Userscript Managers

The source explicitly handles manager compatibility:

| Manager | Source behavior |
|---|---|
| Tampermonkey | Supported |
| Violentmonkey | Supported |
| ScriptCat | Supported |
| OrangeMonkey | Supported |
| FireMonkey | Incomplete support warning |
| Greasemonkey | Not supported |
| Stay | Not tested |
| Direct Chromium execution | Not supported |

The source requires userscript-manager APIs and MutationObserver support. It is not a plain bookmarklet or standalone browser extension.

<a id="guide-installation"></a>

## Installation

1. Install one of the supported userscript managers.
2. Open the source file below.
3. Add the userscript to the manager.
4. Review the manager compatibility and permissions.
5. Open YouTube and use the control panel to configure the plugins.

[Install / open the userscript source](./efem360-YouTube-Advanced-Control-Panel.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop/mobile, YouTube no-cookie embeds, YouTube API embeds and the configured external options page |
| Exclusions | XML/error pages, YouTube Music, Accounts, Studio, redirect routes and transcript site |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `GM_getResourceText`, `GM_getResourceURL`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_notification`, `GM_openInTab`, `unsafeWindow` |
| External page | `raingart.github.io/options.html` |
| License | GPL-3.0 |

## Privacy and Data Handling

- Plugin settings are handled through userscript manager storage.
- Comment retrieval uses YouTube API requests and may require a personal API key.
- The source can open the configured external options page.
- The script runs within YouTube page contexts and reads page data required by individual plugins.
- API keys and account-related data should be treated as private configuration.

Review the source and the destination of any configured API or resource request. The userscript is not a local-only tool when an enabled feature requests remote YouTube data.

<a id="guide-limits"></a>

## Limitations

1. **Large plugin surface:** A YouTube update can break one plugin without breaking the others.
2. **Manager APIs required:** Direct Chromium execution is not supported.
3. **Manager compatibility:** FireMonkey support is incomplete; Greasemonkey is rejected; Stay is untested.
4. **API key and quota:** Comment retrieval is subject to YouTube API limits; the source warns of a 500-comment limit without a personal key.
5. **Page scope:** Some plugins run only on watch pages or selected contexts.
6. **External options page:** The configured options page is outside the efem360 repository.
7. **DOM dependency:** Most interface features rely on current YouTube selectors and page lifecycle.
8. **Independent modules:** Plugin settings and cleanup behavior are feature-specific.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The script reports an unsupported manager**

Use a manager listed as supported above. FireMonkey is marked incomplete, Greasemonkey is not supported, and Stay has not been tested.

**A plugin does not appear or run**

- Confirm that the plugin is enabled.
- Check the current page type against the plugin's supported context.
- Inspect the console for selector or API errors.
- Recheck whether YouTube changed the relevant page element.

**Comment retrieval stops at 500**

The source warns that comment retrieval without a personal YouTube Data API key is limited to 500 comments. Configure a valid key through the relevant setting if you need to request more.

**A feature stops after YouTube changes**

Identify the plugin ID and its runtime before changing unrelated plugins. The panel contains many independent feature modules.

## Development and Maintenance

When updating this script:

- Preserve stable plugin IDs because settings are associated with them.
- Keep each plugin's page scope and cleanup behavior isolated.
- Do not merge unrelated features into one runtime without a clear reason.
- Review API key handling and external resources.
- Test comment API behavior separately from DOM-only plugins.
- Keep manager compatibility checks synchronized with the APIs used.
- Update the feature-group list when plugins are added or removed.

## Verification Status

This document reflects the current source metadata and plugin definitions. It does not claim that all plugins have been tested live on every YouTube page type or userscript manager.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | efem360-maintained metadata and documentation for the large Advanced Control Panel plugin collection. |

## License and Attribution

Developed and maintained by **Kemal Kalender (efem360)** under GPL-3.0. The source includes a broad plugin implementation with its own internal notices; preserve applicable upstream attribution and license notices when modifying or redistributing it.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Gelişmiş Kontrol Paneli` |
| Version | `1.0.0` |
| Matched URLs | `*://www.youtube.com/*`<br>`*://m.youtube.com/*`<br>`*://*.youtube-nocookie.com/embed/*`<br>`*://youtube.googleapis.com/embed/*`<br>`*://raingart.github.io/options.html*` |
| Excluded URLs | `*://*.youtube.com/*.xml*`<br>`*://*.youtube.com/error*`<br>`*://music.youtube.com/*`<br>`*://accounts.youtube.com/*`<br>`*://studio.youtube.com/*`<br>`*://*.youtube.com/redirect?*`<br>`*://*.youtubetranscript.com/*` |
| Execution stage | `document-start` |
| Grants | `GM_getResourceText`<br>`GM_getResourceURL`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_openInTab`<br>`unsafeWindow` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js` |

### Browser APIs and DOM Integration

APIs found in the source: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM storage APIs`, `local/session storage`, `unsafeWindow`, `clipboard`

Example DOM selectors found in the source: `td label[for]`, `.sortable`, `[data-modal]`, `#expander[collapsed]`, `#meta [collapsed] #more, [description-collapsed] #description #expand`, `span.bold.yt-formatted-string:not(:empty)`, `tp-yt-paper-dialog`, `input[type=search]`

These APIs and selectors are source-derived. Changes to the target site's DOM or accessibility attributes may require re-validation.

### Storage, Network, and Dependencies

Literal storage keys found in the source: No persistent storage call with a literal key was found.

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

- [Userscript source](./efem360-YouTube-Advanced-Control-Panel.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
