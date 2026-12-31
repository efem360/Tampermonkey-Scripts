<div align="center">

# ✦ efem360 YouTube Country Selector

**A lightweight userscript that applies a selected YouTube country code through the `gl` URL parameter and the `PREF` cookie.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360.readme.tr.md)

**Kemal Kalender · efem360**

</div>

---

## 📖 Table of contents

- [1. About the project](#guide-project)
- [2. Features](#guide-features)
- [3. Supported pages and requirements](#guide-requirements)
- [4. Installation and updates](#guide-installation)
- [5. Usage and configuration](#guide-usage)
- [6. Architecture and source reference](#guide-implementation)
  - [Supported Country Codes](#chapter-implementation-1)
  - [How It Works](#chapter-implementation-2)
  - [Country Preference vs. Interface Language](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Source-Level Technical Reference](#chapter-implementation-5)
- [7. Permissions, data and privacy](#guide-privacy)
- [8. Compatibility and limitations](#guide-limits)
- [9. Troubleshooting](#guide-troubleshooting)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
- [12. License and project links](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

YouTube uses a region preference to influence region-specific content and some localized discovery surfaces. This userscript provides a prompt-based country selector and applies the chosen country code to the current YouTube URL and the `PREF` cookie.

The script changes the country/region preference. It does not change the interface language; that is controlled separately by YouTube's `hl` preference.


---

<a id="guide-features"></a>

## ✨ 2. Features


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `GM_registerMenuCommand` |

This script requests only `GM_registerMenuCommand` to register the user-invoked manager menu.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js). The **Raw** button there opens the same installation file. Greasy Fork installations use the distribution service's update mechanism; development-main update URLs are not embedded.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open the country preference command in your userscript manager's menu, then enter a supported choice.
2. **Expected result.** Check the gl preference and compare the regional output.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Supported Country Codes

The current source defines the following choices:

| Code | Country / region |
|---|---|
| TR | Türkiye |
| US | United States |
| GB | United Kingdom |
| DE | Germany |
| FR | France |
| CA | Canada |
| AU | Australia |
| JP | Japan |
| KR | South Korea |
| IN | India |
| BR | Brazil |
| MX | Mexico |
| ES | Spain |
| IT | Italy |
| NL | Netherlands |
| PL | Poland |
| RU | Russia |

Only the codes in this list are accepted by the current prompt flow.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript runs on a YouTube page.
2. The prompt appears only after the user invokes the country preference command in the manager menu; never on startup.
3. The default selection is `TR`.
4. If the input is cancelled, empty, or not in the supported list, the script stops without changing the preference.
5. For a valid code, it sets the `gl` query parameter on the current URL.
6. It reads the existing `PREF` cookie and preserves its other key/value entries.
7. It updates the `gl` value in that cookie.
8. It writes the preference cookie only when its value changes and navigates only when URL or preference differs. Re-selecting the current value is a no-op.

The page is reloaded through normal navigation so YouTube can process the updated preference.

<a id="chapter-implementation-3"></a>

### Country Preference vs. Interface Language

The script changes the `gl` preference:

- `gl` represents the country/region preference.
- `hl` represents the interface-language preference.

Changing `gl` does not guarantee that every recommendation, trend, advertisement, or search result will be determined only by the selected country. YouTube may also use account, location, history, and service-specific signals.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.1` |
| Execution timing | `document-idle` |
| Grants | `GM_registerMenuCommand` |
| External API | None |
| Persistent preference | YouTube `PREF` cookie |
| URL preference | `gl` |

The script uses standard browser URL/cookie APIs and the manager menu-command grant.

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Ülke Seçimi` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `GM_registerMenuCommand` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector` |
| Update URL | Distribution service / dağıtım hizmeti |
| Download URL | Distribution service / dağıtım hizmeti |

#### Browser APIs and DOM Integration

APIs found in source: `document.cookie`

Example DOM selectors: No fixed DOM selector was found.

#### Storage, Network, and Dependencies

Literal storage keys: No persistent storage call with a literal key was found.

No additional `@connect` permission is declared.

No `@require` dependency is declared.

#### Manual Verification and Maintenance

1. Check initialization and the primary feature on a matching page.
2. If DOM observation is used, test dynamic content and SPA navigation.
3. If storage is used, verify persistence after reload.
4. Verify declared external permissions and dependencies.
5. Confirm excluded URLs do not run the script.
6. Re-check selectors and metadata after site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | not declared |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Privacy and Data Handling

- The selected country code is written to the YouTube `PREF` cookie.
- The same code is added to the current YouTube URL as `gl`.
- The script does not send the selection to a project-owned server.
- It does not collect account information.
- It does not use an external country lookup service.

YouTube processes the resulting preference according to its own service behavior and policies.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata targets `www.youtube.com`. The cookie is written for the `.youtube.com` domain.

The script depends on YouTube continuing to recognize the `gl` URL parameter and the `PREF` cookie format.

<a id="chapter-limits-2"></a>

### Limitations

1. **Fixed choice list:** Only the country codes included in the source are accepted.
2. **Prompt interface:** The current version uses the browser's native prompt rather than a persistent selector panel.
3. **Preference, not geolocation:** The script changes YouTube's region preference; it does not change the device's IP address or physical location.
4. **Recommendation variability:** YouTube may use additional account and location signals.
5. **Language is separate:** Interface language is controlled by `hl`, not `gl`.
6. **Cookie behavior:** Browser cookie policies and YouTube changes may affect persistence.
7. **No guaranteed regional outcome:** The selected code does not guarantee that every YouTube surface will display content exclusively from that region.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The prompt does not appear**

- Confirm that the userscript is enabled.
- On a standard YouTube page, open the country preference command in the manager menu.
- Check whether another script or browser setting suppresses native prompts.

**The country code is rejected**

Use one of the exact codes listed in the supported-country table. The current implementation expects uppercase values.

**The preference does not persist**

- Check whether cookies are allowed for YouTube.
- Confirm that the browser is not clearing site data on exit.
- Inspect the YouTube `PREF` cookie after navigation.

**The content still looks regional to another country**

The script sets a preference. YouTube may also use account location, network location, viewing history, and other signals.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

**1.0.1 controlled verification:** 7/7 Node scenarios with mocked menu, URL and cookie passed. The earlier version prompted, wrote and navigated on page startup; the current version acts only on explicit choice. No live YouTube account, site or fresh manager test was used. It does not bypass geographical access restrictions, age restrictions or membership requirements.


| Scenario | Manual check |
|---|---|
| First use | Choose another country and reopen the affected page. Check the gl preference and compare the regional output. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source code and metadata. It does not claim that every region has been tested or that YouTube will apply the preference identically to every account.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the supported country list synchronized with the prompt and documentation.
- Preserve unrelated key/value entries in the existing `PREF` cookie.
- Keep `gl` distinct from the `hl` language preference.
- Recheck cookie-domain and navigation behavior after YouTube changes.
- Update this document when country codes or persistence behavior change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | User-invoked manager command only; no startup prompt/write/navigation, current choice no-op, GPL-3.0-only distribution metadata. |
| 1.0.0 | Initial documented country selector using a prompt, the `gl` URL parameter and the YouTube `PREF` cookie. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Licensed GPL-3.0-only; see the repository license and metadata.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
