<div align="center">

# ✦ efem360 YouTube Language Selector

### Change YouTube's Interface Language Preference

**A prompt-based userscript that updates YouTube's `hl` preference in the current URL and the `PREF` cookie.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Language-Selector.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube exposes an interface-language preference through the `hl` parameter. This userscript provides a small prompt-based selector and applies the selected language code to the current URL and YouTube's `PREF` cookie.

The script changes the interface-language preference. It does not change the country/region preference, video audio language, subtitle track, or the language of creator-provided content.

## Supported Language Codes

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

<a id="guide-implementation"></a>

## How It Works

1. The userscript runs on a YouTube page.
2. It displays a prompt containing the supported language codes.
3. The default selection is `tr`.
4. If the input is cancelled, empty, or not in the supported list, the script stops without changing the preference.
5. For a valid code, it sets the `hl` query parameter on the current URL.
6. It reads the existing `PREF` cookie and preserves other key/value entries.
7. It updates the `hl` value in that cookie.
8. It writes the cookie for `.youtube.com` with a one-year maximum age and navigates to the updated URL.

## Language vs. Country Preference

The script changes the interface-language preference:

- `hl` controls the YouTube interface language.
- `gl` controls the country/region preference.

Changing `hl` does not translate video titles, descriptions, comments, audio, or subtitles that are supplied in another language. Those are separate content and playback settings.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add it to your userscript manager.
4. Open YouTube and run the script on a supported page.
5. Enter one of the supported language codes in the prompt.

[Install / open the userscript source](./efem360-YouTube-Language-Selector.js)

## Metadata and Runtime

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

## Privacy and Data Handling

- The selected language code is written to YouTube's `PREF` cookie.
- The same code is added to the current YouTube URL as `hl`.
- The selection is not sent to a project-owned server.
- The script does not collect account information.
- No external translation service is used.

YouTube processes the preference according to its own service behavior and policies.

## Compatibility

The metadata targets `www.youtube.com`. The cookie is written for the `.youtube.com` domain.

The script depends on YouTube continuing to recognize the `hl` URL parameter and the `PREF` cookie format.

<a id="guide-limits"></a>

## Limitations

1. **Fixed language list:** Only the codes in the source are accepted.
2. **Prompt interface:** The current version uses the browser's native prompt.
3. **Interface only:** It does not translate video content, audio, comments or subtitles.
4. **Country is separate:** It does not change YouTube's `gl` region preference.
5. **Cookie behavior:** Browser cookie restrictions can affect persistence.
6. **No guaranteed language coverage:** Some YouTube surfaces or third-party content may remain in another language.

<a id="guide-troubleshooting"></a>

## Troubleshooting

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

## Development and Maintenance

When updating this script:

- Keep the supported language list synchronized with the prompt and this document.
- Preserve unrelated entries in the existing `PREF` cookie.
- Keep `hl` distinct from the `gl` country preference.
- Recheck cookie-domain and navigation behavior after YouTube changes.
- Update this document when language codes or persistence behavior change.

## Verification Status

This document reflects the current source code and metadata. It does not claim that every listed language or every YouTube interface surface has been tested live.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented language selector using a prompt, the `hl` URL parameter and the YouTube `PREF` cookie. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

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

### Browser APIs and DOM Integration

APIs found in source: `document.cookie`

Example DOM selectors: No fixed DOM selector was found.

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

- [Userscript source](./efem360-YouTube-Language-Selector.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
