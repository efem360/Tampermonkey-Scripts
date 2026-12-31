<div align="center">

# ✦ efem360 YouTube Compact Watch Layout

**A CSS userscript that makes YouTube's desktop watch-page recommendation column more compact by reducing thumbnail dimensions and title typography.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360.readme.tr.md)

**Kemal Kalender · efem360**

</div>

---

<a id="guide-project"></a>
<a id="chapter-project-1"></a>

## 1. About the project

Makes recommendation thumbnails and titles more compact in the watch-page sidebar. Does not alter home, search, Shorts or the player.

<a id="guide-features"></a>
<a id="chapter-features-1"></a>

## 2. Features

- 33% width for selected recommendation thumbnails.
- Compact titles with 1.3rem text and 1.4em line height.
- Local CSS, no polling, continuous DOM scan or inline-width mutations.
- Removes its own stylesheet when leaving the watch page.

<a id="guide-requirements"></a>


## 3. Supported pages and requirements

YouTube desktop web, `https://www.youtube.com/*`; excludes frames. A userscript manager is required; no privileged grant is requested.

<a id="guide-installation"></a>


## 4. Installation and updates

1. Enable a userscript manager.
2. Install from the Greasy Fork listing; review the [stable distribution source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) first if desired.
3. Check version 1.0.1. Updates are managed by the distribution channel, not the development branch.

<a id="guide-usage"></a>


## 5. Usage

Open a YouTube watch page. Matching recommendation cards in the right sidebar appear more compact. Disable the userscript and reload to restore the normal layout.

<a id="guide-implementation"></a>
<a id="chapter-implementation-1"></a>
<a id="chapter-implementation-2"></a>
<a id="chapter-implementation-3"></a>
<a id="chapter-implementation-4"></a>

## 6. Architecture and source reference

Creates one owned stylesheet when `location.pathname === '/watch'`. CSS targets only `#secondary #related` inside `ytd-watch-flexy`. `yt-navigate-finish` and `popstate` synchronize its owned style.

<a id="guide-privacy"></a>
<a id="chapter-privacy-1"></a>

## 7. Permissions, data and privacy

No privileged grants, network requests, storage or account data; local CSS only. No likes, comments or playback actions.

<a id="guide-limits"></a>
<a id="chapter-limits-1"></a>
<a id="chapter-limits-2"></a>

## 8. Compatibility and limitations

YouTube may change recommendation DOM and CSS classes. Not every card type or mobile layout is guaranteed.

<a id="guide-troubleshooting"></a>
<a id="chapter-troubleshooting-1"></a>

## 9. Troubleshooting

Check whether the script is enabled and the page is `/watch`. YouTube may have changed classes. Try it without overlapping layout scripts.

<a id="guide-verification"></a>
<a id="chapter-verification-1"></a>

## 10. Verification

Controlled 1.0.1 checks verified no home stylesheet/polling, one watch stylesheet, removal for Shorts/back navigation and preservation of native inline width. No native browser/manager result is claimed for this round.

<a id="guide-maintenance"></a>
<a id="chapter-maintenance-1"></a>
<a id="chapter-maintenance-2"></a>

## 11. Version history

| Version | Notes |
|---|---|
| 1.0.1 | Scoped watch layout; removed polling and inline mutations. GPL-3.0-only and distribution metadata. |
| 1.0.0 | Initial version. |

<a id="guide-license"></a>
<a id="chapter-license-1"></a>
<a id="chapter-license-2"></a>

## 12. License and project links

**GPL-3.0-only** · Kemal Kalender (efem360). [License](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Stable source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues).
