<div align="center">

# ✦ efem360 YouTube Language Selector

**A prompt-based userscript that updates YouTube's `hl` preference in the current URL and the `PREF` cookie.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Language-Selector.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Supported Language Codes](#chapter-implementation-1)
  - [How It Works](#chapter-implementation-2)
  - [Language vs. Country Preference](#chapter-implementation-3)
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

YouTube exposes an interface-language preference through the `hl` parameter. This userscript provides a small prompt-based selector and applies the selected language code to the current URL and YouTube's `PREF` cookie.

The script changes the interface-language preference. It does not change the country/region preference, video audio language, subtitle track, or the language of creator-provided content.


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
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Language-Selector.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Choose another interface language and reopen YouTube.
2. **Expected result.** Check the hl preference and the language of interface labels.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Supported Language Codes

The current source defines these options:

| Code | Language |
|---|---|
| `tr` | Turkish |
| `en` | English |
| `de` | German |
| `fr` | French |
| `es` | Spanish |
| `it` | Italian |
| `pt-BR` | Portuguese (Brazil) |
| `ru` | Russian |
| `ja` | Japanese |
| `ko` | Korean |
| `ar` | Arabic |
| `zh-CN` | Chinese (Simplified) |

Only the codes in this list are accepted by the current prompt flow.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript runs on a YouTube page.
2. It displays a prompt containing the supported language codes.
3. The default selection is `tr`.
4. If the input is cancelled, empty, or not in the supported list, the script stops without changing the preference.
5. For a valid code, it sets the `hl` query parameter on the current URL.
6. It reads the existing `PREF` cookie and preserves other key/value entries.
7. It updates the `hl` value in that cookie.
8. It writes the cookie for `.youtube.com` with a one-year maximum age and navigates to the updated URL.

<a id="chapter-implementation-3"></a>

### Language vs. Country Preference

The script changes the interface-language preference:

- `hl` controls the YouTube interface language.
- `gl` controls the country/region preference.

Changing `hl` does not translate video titles, descriptions, comments, audio, or subtitles that are supplied in another language. Those are separate content and playback settings.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent preference | YouTube `PREF` cookie |
| URL preference | `hl` |

The script uses native browser URL and cookie APIs. It does not require a Tampermonkey GM API grant.

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Dil Seçimi` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Language_Selector` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js` |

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

- The selected language code is written to YouTube's `PREF` cookie.
- The same code is added to the current YouTube URL as `hl`.
- The selection is not sent to a project-owned server.
- The script does not collect account information.
- No external translation service is used.

YouTube processes the preference according to its own service behavior and policies.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The metadata targets `www.youtube.com`. The cookie is written for the `.youtube.com` domain.

The script depends on YouTube continuing to recognize the `hl` URL parameter and the `PREF` cookie format.

<a id="chapter-limits-2"></a>

### Limitations

1. **Fixed language list:** Only the codes in the source are accepted.
2. **Prompt interface:** The current version uses the browser's native prompt.
3. **Interface only:** It does not translate video content, audio, comments or subtitles.
4. **Country is separate:** It does not change YouTube's `gl` region preference.
5. **Cookie behavior:** Browser cookie restrictions can affect persistence.
6. **No guaranteed language coverage:** Some YouTube surfaces or third-party content may remain in another language.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The prompt does not appear**

- Confirm that the userscript is enabled.
- Reload a standard YouTube page.
- Check whether another extension suppresses native prompts.

**The language code is rejected**

Use one of the exact codes in the supported-language table, including the casing and hyphen in `pt-BR` and `zh-CN`.

**The interface language does not change**

- Check whether YouTube accepted the updated URL.
- Inspect the `PREF` cookie.
- Reload the page after the script navigates.
- Remember that some content is supplied in its original language and is not translated by this script.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Choose another interface language and reopen YouTube. Check the hl preference and the language of interface labels. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source code and metadata. It does not claim that every listed language or every YouTube interface surface has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the supported language list synchronized with the prompt and this document.
- Preserve unrelated entries in the existing `PREF` cookie.
- Keep `hl` distinct from the `gl` country preference.
- Recheck cookie-domain and navigation behavior after YouTube changes.
- Update this document when language codes or persistence behavior change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented language selector using a prompt, the `hl` URL parameter and the YouTube `PREF` cookie. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Language-Selector.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Language-Selector.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
