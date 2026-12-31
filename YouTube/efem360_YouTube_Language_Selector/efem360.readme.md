<div align="center">

# ✦ efem360 YouTube Language Selector

**A lightweight userscript that changes YouTube's display language only when you select it in the manager menu.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Language_Selector/efem360.readme.tr.md)

**Kemal Kalender · efem360**

</div>

---

<a id="guide-project"></a>
<a id="chapter-project-1"></a>

## 1. About the project

Changes the interface language at your request, not the region, audio, subtitle track or creator content.

<a id="guide-features"></a>


## 2. Features

- Explicit manager menu selection.
- 12 supported language codes: tr, en, de, fr, es, it, pt-BR, ru, ja, ko, ar, zh-CN.
- Cancel, invalid and already-selected choices are no-ops.
- Only the `hl` field in `PREF` and URL is changed; other values are preserved.

<a id="guide-requirements"></a>


## 3. Supported pages and requirements

YouTube desktop web, `https://www.youtube.com/*`; excludes frames. A userscript manager with `GM_registerMenuCommand` support is required.

<a id="guide-installation"></a>


## 4. Installation and updates

1. Enable a userscript manager.
2. Install from the Greasy Fork listing; review the [stable distribution source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) first if desired.
3. Check version 1.0.1. Updates are managed by the distribution channel, not the development branch.

<a id="guide-usage"></a>


## 5. Usage

On YouTube, open the userscript manager menu and choose **YouTube dilini seç / Choose YouTube language**. Enter one of the supported codes. Cancel leaves everything unchanged.

<a id="guide-implementation"></a>
<a id="chapter-implementation-1"></a>
<a id="chapter-implementation-2"></a>
<a id="chapter-implementation-3"></a>
<a id="chapter-implementation-4"></a>
<a id="chapter-implementation-5"></a>

## 6. Architecture and source reference

Only when the menu command is selected, the current URL and `PREF` preference cookie are examined. Only `hl` is updated; other values are preserved. The normal same-page URL is navigated only if its language differs. No automatic startup prompt.

<a id="guide-privacy"></a>
<a id="chapter-privacy-1"></a>

## 7. Permissions, data and privacy

`GM_registerMenuCommand` adds only the menu command. No account data, credentials, messages or content are collected; no external network requests. Only YouTube's normal local `PREF` language field is changed.

<a id="guide-limits"></a>
<a id="chapter-limits-1"></a>
<a id="chapter-limits-2"></a>

## 8. Compatibility and limitations

YouTube may change `hl` and `PREF` parsing; final language application depends on YouTube. The language selector does not change country or access restrictions.

<a id="guide-troubleshooting"></a>
<a id="chapter-troubleshooting-1"></a>

## 9. Troubleshooting

If the command does not appear, check the manager's menu API support and whether the script is enabled. If the language does not change, check YouTube's normal settings.

<a id="guide-verification"></a>
<a id="chapter-verification-1"></a>

## 10. Verification

Controlled 1.0.1 checks verified no startup prompt/cookie/navigation, cancel, invalid, same language and explicit choice. No native browser/manager result is claimed for this round.

<a id="guide-maintenance"></a>
<a id="chapter-maintenance-1"></a>
<a id="chapter-maintenance-2"></a>

## 11. Version history

| Version | Notes |
|---|---|
| 1.0.1 | Explicit menu selection; removed startup prompts and unnecessary navigation. GPL-3.0-only and distribution metadata. |
| 1.0.0 | Initial version. |

<a id="guide-license"></a>
<a id="chapter-license-1"></a>
<a id="chapter-license-2"></a>

## 12. License and project links

**GPL-3.0-only** · Kemal Kalender (efem360). [License](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Stable source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues).
