<div align="center">

# ✦ efem360 YouTube Age Restriction Bypass

### Alternative Playback Flow for Restricted YouTube Videos

**A userscript that attempts an alternative playback route for selected age-restricted or warning-gated YouTube videos.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0?style=for-the-badge)](./efem360-YouTube-Age-Restriction-Bypass.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Maintained by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Installation](#guide-installation) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube may apply age checks or warning screens to selected videos. This userscript attempts to use an alternative playback flow when it detects a supported restricted-video context.

The source is a transpiled userscript adaptation of the external Simple YouTube Age Restriction Bypass project. It attempts to inject its logic into the page context where required and uses alternative playback request paths.

This is not an official YouTube feature. It does not guarantee that every restricted video can be played, and it does not change the user's age, account status, location, or entitlement.

## Supported Website Contexts

The metadata includes:

- `www.youtube.com`
- `www.youtube-nocookie.com`
- `m.youtube.com`
- `music.youtube.com`

The script runs at `document-start` so its request and player hooks can be installed before the page completes initialization.

## Main Behavior

- Detects supported age-restricted or warning-gated playback contexts.
- Attempts an alternative playback route when applicable.
- Includes logic intended to operate across standard YouTube, mobile YouTube, YouTube Music and embedded-player hostnames.
- Uses page-context injection logic for compatibility with userscript sandbox restrictions.
- Stores selected preference/state values in localStorage, according to the current project documentation.

The exact result depends on the current source implementation, the availability of the alternative route, and YouTube's server-side checks.

## How It Works at a High Level

1. The userscript starts early on a matching YouTube host.
2. It checks whether it is executing in the page context or an isolated userscript context.
3. When required, it attempts to inject its runtime into the page window.
4. It monitors the relevant video/player request flow.
5. If a supported restriction condition is detected, it attempts to obtain playback through an alternative route.
6. The browser loads the resulting media/player response if the route remains available.

The script does not itself host video files.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to your manager.
4. Review the source and any external request behavior before enabling it.
5. Open a supported YouTube video page.

[Install / open the userscript source](./efem360-YouTube-Age-Restriction-Bypass.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `www.youtube.com`, `www.youtube-nocookie.com`, `m.youtube.com`, `music.youtube.com` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| External dependencies | Alternative playback/proxy infrastructure used by the source |
| Persistent state | Browser `localStorage` |

The userscript metadata does not declare GM API grants. The source includes page-context injection logic.

## External Requests and Privacy

The source uses alternative playback infrastructure rather than relying exclusively on YouTube's standard playback route.

This has privacy and trust implications:

- Video identifiers and request metadata may be sent to third-party infrastructure as part of the alternative playback flow.
- A third-party proxy is not controlled by the efem360 project.
- The proxy may be unavailable, change its behavior, or stop supporting the current request format.
- The userscript does not provide a guarantee about the third party's retention or processing practices.

Review the current source and the destinations it contacts before installation. Do not assume that all playback requests remain within YouTube.

## Limitations and Compatibility

1. **No guaranteed access:** The alternative route may fail for some videos.
2. **Service dependency:** The script depends on external infrastructure and its availability.
3. **YouTube changes:** Player APIs, request formats, authentication checks and host behavior can change.
4. **Account and region restrictions:** The script cannot guarantee that account, region, rights-holder or server-side restrictions will be bypassed.
5. **Browser compatibility:** Page-context injection and media playback behavior can vary by browser and userscript manager.
6. **Privacy trade-off:** Alternative playback may disclose video identifiers or request details to third-party services.
7. **No video hosting:** The script does not host or permanently store video files.
8. **Terms and local law:** Users are responsible for understanding the applicable platform terms and local legal requirements.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The video still shows an age or warning screen**

- Confirm that the script is enabled on the current host.
- Reload the page after enabling it.
- Check whether the alternative playback service is available.
- Review the browser console for request or injection errors.

**Playback starts but fails later**

The alternative route may have changed or may not support the current video. YouTube can also change its playback response format.

**The script has no effect on an embedded video**

Confirm that the embedded page uses one of the hostnames declared in the metadata. Some embeds or third-party wrappers may not match.

## Security and Maintenance Notes

Because this script interacts with playback requests and uses alternative infrastructure:

- Review all external destinations before enabling a new version.
- Do not add unrelated permissions.
- Keep third-party dependency disclosures current.
- Recheck the page-context injection path after browser/userscript-manager updates.
- Do not claim guaranteed playback or universal compatibility.
- Update this document when the external route or persistence behavior changes.

## Verification Status

This document describes the current source metadata and high-level behavior. It does not claim that the alternative playback route has been tested against every restricted video, browser, account, or region.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial efem360 userscript adaptation documented for supported YouTube hostnames. |

## Upstream Attribution

The source comments identify the underlying implementation as a transpiled version of [Simple YouTube Age Restriction Bypass](https://github.com/zerodytrash/Simple-YouTube-Age-Restriction-Bypass). Review that project's license and notices alongside this repository's licensing information.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Yaş Sınırı Atlama` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://www.youtube-nocookie.com/*`<br>`https://m.youtube.com/*`<br>`https://music.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js` |

### Browser APIs and DOM Integration

APIs found in the source: `XMLHttpRequest`, `setInterval`, `setTimeout`, `local/session storage`

Example DOM selectors found in the source: `:scope > div`, `:scope > *`, `.notification-action-response-text`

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

- [Userscript source](./efem360-YouTube-Age-Restriction-Bypass.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
