<div align="center">

# ✦ efem360 YouTube Control Center · Master Hub 2.4.0-preview

### Central Panel for Independent YouTube Helper Modules

**A standalone userscript that manages integrated YouTube helper features through one panel, with stored module states, dynamic-page handling and Return YouTube Dislike integration.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-2.4.0?style=for-the-badge)](./Master-Hub-2.4.0-preview.user.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Developed by Kemal Kalender · efem360**

</div>

---

## Overview

YouTube helper scripts often require separate installation, configuration and maintenance. Master Hub 2.4.0-preview groups a set of integrated helper modules behind one central panel.

The panel allows the user to enable or disable available modules and adjust their settings where the module provides configuration. The script observes YouTube's dynamic interface and single-page navigation so its features can continue operating as page content changes.

This is the standalone 2.4.0-preview release. It is an older version and should not be run alongside another Master Hub build that uses the same page UI or storage keys.



## Release status and version-specific notes

**Status: development preview.**

This is a separate development preview based on 2.3.3, not the stable release. The stable userscript remains 2.3.3. Do not install both versions together because module state and page controls may conflict.

Introduces a compact 320px panel, module search, active-only filtering, active/total counts and per-module information/settings controls while retaining existing module IDs and stored setting keys. Static node --check passed; no live browser test was performed. Teardown, async error boundaries, Trusted Types, host behavior and mobile layout remain open review areas.

This file is a version-specific snapshot. It should not be treated as an alias for another Master Hub release.

## Main Features

- Central panel for integrated YouTube helper modules.
- Per-module enable/disable state.
- Module-specific settings where implemented.
- Persistent module state through userscript manager storage.
- Dynamic DOM observation.
- YouTube single-page navigation handling.
- Return YouTube Dislike integration for dislike information.
- Userscript menu and notification integration.
- Page-level style injection.

The exact module set and settings are defined by the 2.4.0-preview source file.

## Central Panel

The panel is the main entry point for managing the integrated modules.

A module can be enabled or disabled without installing a separate userscript for that module. Where a module exposes additional settings, those settings are managed through the panel.

The panel's appearance and module availability depend on the current source configuration and the YouTube page context.

## Module State and Storage

The source uses userscript manager storage to retain module states and preferences.

The declared storage APIs include:

- `GM_getValue` for reading saved values.
- `GM_setValue` for storing values.

This storage is associated with the userscript manager profile. It is not an efem360 cloud account or cross-device synchronization service.

## Dynamic Page and Navigation Handling

YouTube is a single-page application. Navigation between videos and page sections may occur without a full document reload.

Master Hub 2.4.0-preview observes relevant DOM changes and handles navigation so integrated modules can re-evaluate the current page and maintain their controls.

Duplicate execution and stale page elements remain possible concerns when another version of Master Hub or another script modifies the same interface.

## Return YouTube Dislike Integration

The source declares a connection to:

- `returnyoutubedislikeapi.com`

This service provides independent dislike information. The values are not official YouTube dislike counts.

The script also declares YouTube connectivity for its page-level operations. Review the source's current request paths and permissions before installation.

## Installation

1. Install and enable a userscript manager that supports the declared GM APIs.
2. Open the source file below.
3. Add the userscript to your manager.
4. Reload YouTube.
5. Open the Master Hub panel and configure the available modules.

[Install / open the userscript source](./Master-Hub-2.4.0-preview.user.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | YouTube desktop/mobile, YouTube Music and YouTube Studio |
| Exclusions | Embedded players and live-chat pages |
| Version | `2.4.0-preview` |
| Execution timing | `document-start` |
| Grants | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM_addValueChangeListener`, `GM_info`, `unsafeWindow`, `GM.xmlHttpRequest` |
| Connected hosts | `returnyoutubedislikeapi.com`, `youtube.com`, `gist.github.com`, `gist.githubusercontent.com` |
| Persistent storage | Userscript manager storage |
| License | MIT |

## Trusted Types Note

The source includes a pass-through default Trusted Types policy when the browser supports Trusted Types and no default policy exists.

This is a compatibility behavior in the source and is not a required part of every module. A pass-through policy can affect the page's Trusted Types enforcement posture. Review this code before enabling the script in an environment that relies on strict Trusted Types protections.

## Privacy and External Communication

- Module states and preferences are stored through the userscript manager.
- The script communicates with Return YouTube Dislike for its dislike-data feature.
- The source declares YouTube connectivity for page-related operations.
- The script does not define an efem360 cloud account or remote settings database.
- The external dislike service is independent of YouTube and efem360.
- The 2.3.x source also declares GitHub Gist hosts for module/source synchronization and update-related operations. These are external resources and are not hosted by the efem360 repository.

Review the current source and connected hosts before enabling the script. Do not assume all data processing occurs locally.

## Compatibility

The script targets YouTube desktop and mobile web pages. Embedded player and live-chat routes are excluded.

It depends on YouTube's current DOM, player controls, navigation lifecycle and the availability of Return YouTube Dislike.

## Limitations

1. **Older release:** Version 2.4.0-preview is not the latest Master Hub generation.
2. **Version conflicts:** Running it beside another Master Hub build can cause duplicate panels, event listeners or shared-storage conflicts.
3. **DOM dependency:** YouTube interface changes can affect individual modules.
4. **External service:** Dislike information depends on Return YouTube Dislike availability and its data.
5. **Estimated dislikes:** Returned dislike values are not official YouTube counts.
6. **Trusted Types:** The pass-through policy should be reviewed in strict security environments.
7. **Module scope:** Only modules included in this 2.4.0-preview source are available.

## Troubleshooting

**The panel does not appear**

- Confirm that the userscript is enabled.
- Reload YouTube.
- Check the browser console for initialization errors.
- Ensure another Master Hub version is not already active.

**A module does not work**

- Confirm that the module is enabled in the panel.
- Check whether the current page exposes the elements the module requires.
- Review console errors after YouTube interface changes.

**Dislike data is missing**

- Check whether Return YouTube Dislike has data for the current video.
- Inspect network errors for the declared API host.
- Remember that the service may not have an estimate for every video.

## Development and Maintenance

When updating this release:

- Keep module state keys consistent.
- Avoid running multiple Master Hub generations on the same page.
- Recheck dynamic navigation and observer behavior.
- Keep external host permissions limited to required services.
- Document any module added or removed from the 2.4.0-preview build.
- Review Trusted Types behavior separately from module logic.
- Update this document when module settings or integrations change.

## Verification Status

This document reflects the 2.4.0-preview source metadata and documented architecture. It does not claim live testing of every module, YouTube page type or Return YouTube Dislike response.

## Version History

| Version | Notes |
|---|---|
| 2.4.0-preview | Introduces a compact 320px panel, module search, active-only filtering, active/total counts and per-module information/settings controls while retaining existing module IDs and stored setting keys. Static node --check passed; no live browser test was performed. Teardown, async error boundaries, Trusted Types, host behavior and mobile layout remain open review areas. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

| Field | Source value |
|---|---|
| Script name | `YouTube Kontrol Merkezi • Master Hub`<br>`efem360 YouTube Abone Kanal Vurgulayıcı`<br>`efem360 YouTube Abonelik Filtresi`<br>`efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle`<br>`efem360 YouTube Hız Kontrol Paneli`<br>`efem360 YouTube Katıla Özel Videoları Gizle`<br>`efem360 YouTube Kompakt İzleme Görünümü`<br>`efem360 YouTube Music Kontrol Merkezi`<br>`efem360 YouTube Otomatik Oynatmayı Kapat`<br>`efem360 YouTube Otomatik Özetleyici`<br>`efem360 YouTube Premium Logo`<br>`efem360 YouTube Yapay Zeka İçerik Filtresi`<br>`efem360 YouTube Yorumcu İsimlerini Göster` |
| Version | `2.4.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0`<br>`1.0.0` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*`<br>`https://www.youtube.com/*`<br>`*://*.youtube.com/*`<br>`*://*.youtube-nocookie.com/*`<br>`https://www.youtube.com/*`<br>`https://www.youtube.com/*`<br>`https://www.youtube.com/*`<br>`https://m.youtube.com/*`<br>`https://www.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://www.youtube.com/*`<br>`*://www.youtube.com/*`<br>`*://youtube.com/*`<br>`*://m.youtube.com/*`<br>`now covers all YouTube pages so the script stays alive across`<br>`https://www.youtube.com/*`<br>`https://www.youtube.com/*`<br>`https://m.youtube.com/*`<br>`https://www.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*` |
| Excluded URLs | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*`<br>`https://www.youtube.com/embed/*`<br>`https://www.youtube.com/persist_identity`<br>`https://studio.youtube.com/persist_identity`<br>`https://studio.youtube.com/ytscframe`<br>`https://www.youtube.com/embed/*` |
| Execution stage | `document-start`<br>`document-idle`<br>`document-idle`<br>`document-start`<br>`document-idle`<br>`document-start`<br>`document-idle`<br>`document-start`<br>`document-idle`<br>`document-idle`<br>`document-idle`<br>`document-start`<br>`document-idle` |
| Grants | `GM_getValue`<br>`GM_setValue`<br>`GM_addStyle`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_xmlhttpRequest`<br>`GM_addValueChangeListener`<br>`GM_info`<br>`unsafeWindow`<br>`GM.xmlHttpRequest`<br>`GM_setValue`<br>`GM_getValue`<br>`GM_addValueChangeListener`<br>`GM_registerMenuCommand`<br>`GM_xmlhttpRequest`<br>`GM_info`<br>`GM_setValue`<br>`GM_getValue`<br>`unsafeWindow`<br>`none`<br>`none`<br>`none`<br>`none`<br>`none`<br>`none`<br>`none`<br>`none`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand`<br>`GM_addStyle`<br>`none` |
| External connection permissions | `returnyoutubedislikeapi.com`<br>`youtube.com`<br>`gist.github.com`<br>`gist.githubusercontent.com`<br>`gist.github.com`<br>`gist.githubusercontent.com` |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | `page` |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abonelik%20Filtresi.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Premium%20Logo.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js`<br>`https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js` |

### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `fetch`, `XMLHttpRequest`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `GM storage APIs`, `local/session storage`, `IndexedDB`, `cookies`, `unsafeWindow`, `Trusted Types`

Example DOM selectors: `#autoLikerMarker`, `.ytp-progress-bar`, `video`, `#al-percent`, `#al-percent-val`, `#al-save`, `#al-debug`, `#al-reset`

### Storage, Network, and Dependencies

Literal storage keys: `autoLiker_percent`, `autoLiker_debug`, `autoLiker_liked`, `blacklist_pro_data`, `savedwhites_pro`, `timer_pro`, `hidecomments_pro`, `enablepause_pro`, `hideshorts_pro`, `showbuttons_pro`, `shorts_gecikme`, `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`, `slopout_`

External hosts authorized by metadata: `returnyoutubedislikeapi.com`<br>`youtube.com`<br>`gist.github.com`<br>`gist.githubusercontent.com`<br>`gist.github.com`<br>`gist.githubusercontent.com`.
No `@require` dependency is declared.

### Manual Verification and Maintenance

1. Check initialization and the primary feature on a matching page.
2. If DOM observation is used, test dynamic content and SPA navigation.
3. If storage is used, verify persistence after reload.
4. Verify any declared external permission or dependency.
5. Confirm that excluded URLs do not run the script.
6. Re-check metadata and selectors after site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./Master-Hub-2.4.0-preview.user.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
