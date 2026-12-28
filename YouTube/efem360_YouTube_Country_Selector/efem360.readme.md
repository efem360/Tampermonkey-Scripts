<div align="center">

# ✦ efem360 YouTube Country Selector

### Change YouTube's Region Preference

**A lightweight userscript that applies a selected YouTube country code through the `gl` URL parameter and the `PREF` cookie.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Country-Selector.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Installation](#guide-installation) · [How It Works](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube uses a region preference to influence region-specific content and some localized discovery surfaces. This userscript provides a prompt-based country selector and applies the chosen country code to the current YouTube URL and the `PREF` cookie.

The script changes the country/region preference. It does not change the interface language; that is controlled separately by YouTube's `hl` preference.

## Supported Country Codes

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

<a id="guide-implementation"></a>

## How It Works

1. The userscript runs on a YouTube page.
2. It displays a prompt containing the supported country codes.
3. The default selection is `TR`.
4. If the input is cancelled, empty, or not in the supported list, the script stops without changing the preference.
5. For a valid code, it sets the `gl` query parameter on the current URL.
6. It reads the existing `PREF` cookie and preserves its other key/value entries.
7. It updates the `gl` value in that cookie.
8. It writes the cookie for `.youtube.com` with a one-year maximum age and navigates to the updated URL.

The page is reloaded through normal navigation so YouTube can process the updated preference.

## Country Preference vs. Interface Language

The script changes the `gl` preference:

- `gl` represents the country/region preference.
- `hl` represents the interface-language preference.

Changing `gl` does not guarantee that every recommendation, trend, advertisement, or search result will be determined only by the selected country. YouTube may also use account, location, history, and service-specific signals.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add it to your userscript manager.
4. Open YouTube and run the script on a supported page.
5. Enter one of the listed country codes in the prompt.

[Install / open the userscript source](./efem360-YouTube-Country-Selector.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent preference | YouTube `PREF` cookie |
| URL preference | `gl` |

The script uses standard browser URL and cookie APIs. It does not require a Tampermonkey GM API grant.

## Privacy and Data Handling

- The selected country code is written to the YouTube `PREF` cookie.
- The same code is added to the current YouTube URL as `gl`.
- The script does not send the selection to a project-owned server.
- It does not collect account information.
- It does not use an external country lookup service.

YouTube processes the resulting preference according to its own service behavior and policies.

## Compatibility

The metadata targets `www.youtube.com`. The cookie is written for the `.youtube.com` domain.

The script depends on YouTube continuing to recognize the `gl` URL parameter and the `PREF` cookie format.

<a id="guide-limits"></a>

## Limitations

1. **Fixed choice list:** Only the country codes included in the source are accepted.
2. **Prompt interface:** The current version uses the browser's native prompt rather than a persistent selector panel.
3. **Preference, not geolocation:** The script changes YouTube's region preference; it does not change the device's IP address or physical location.
4. **Recommendation variability:** YouTube may use additional account and location signals.
5. **Language is separate:** Interface language is controlled by `hl`, not `gl`.
6. **Cookie behavior:** Browser cookie policies and YouTube changes may affect persistence.
7. **No guaranteed regional outcome:** The selected code does not guarantee that every YouTube surface will display content exclusively from that region.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The prompt does not appear**

- Confirm that the userscript is enabled.
- Reload a standard YouTube page.
- Check whether another script or browser setting suppresses native prompts.

**The country code is rejected**

Use one of the exact codes listed in the supported-country table. The current implementation expects uppercase values.

**The preference does not persist**

- Check whether cookies are allowed for YouTube.
- Confirm that the browser is not clearing site data on exit.
- Inspect the YouTube `PREF` cookie after navigation.

**The content still looks regional to another country**

The script sets a preference. YouTube may also use account location, network location, viewing history, and other signals.

## Development and Maintenance

When updating this script:

- Keep the supported country list synchronized with the prompt and documentation.
- Preserve unrelated key/value entries in the existing `PREF` cookie.
- Keep `gl` distinct from the `hl` language preference.
- Recheck cookie-domain and navigation behavior after YouTube changes.
- Update this document when country codes or persistence behavior change.

## Verification Status

This document reflects the current source code and metadata. It does not claim that every region has been tested or that YouTube will apply the preference identically to every account.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented country selector using a prompt, the `gl` URL parameter and the YouTube `PREF` cookie. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Ülke Seçimi` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Country_Selector` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js` |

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

- [Userscript source](./efem360-YouTube-Country-Selector.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
