<div align="center">

# ✦ efem360 YouTube Premium Logo

**A visual userscript that replaces the standard YouTube logo artwork with a Premium-style SVG appearance for signed-in users.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Premium-Logo.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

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
  - [Signed-In State Handling](#chapter-implementation-1)
  - [How It Works](#chapter-implementation-2)
  - [Metadata and Runtime](#chapter-implementation-3)
  - [Source-Level Technical Reference](#chapter-implementation-4)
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

The YouTube logo has different visual treatments across its standard and Premium branding. This userscript changes the logo artwork to a Premium-style appearance when the page indicates that the viewer is signed in.

This is a visual modification only. It does not provide a YouTube Premium subscription, remove advertisements, unlock Premium playback features, or change account entitlements.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Waits for the YouTube page load event before starting its logo observer.
- Locates the current YouTube logo SVG.
- Checks the visible account/sign-in state.
- Replaces the logo SVG path artwork for signed-in users.
- Avoids applying the Premium-style logo when the page presents a sign-in link.
- Uses a MutationObserver to handle logo elements recreated by YouTube.
- Does not require a settings panel or persistent storage.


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
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Premium-Logo.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open YouTube while signed in and compare the masthead logo.
2. **Expected result.** The targeted logo changes without changing account entitlements.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Signed-In State Handling

The script checks the page's account/avatar state before applying the replacement.

When a sign-in link is detected, the script skips the logo replacement. This prevents the Premium-style logo from being applied to a page state that appears signed out.

The detection depends on YouTube's current account and logo markup.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript runs on a YouTube page.
2. It waits for the window load event.
3. It locates the logo SVG element.
4. It checks whether the page appears to be signed in.
5. If the signed-in condition is met, it replaces the relevant SVG artwork.
6. A MutationObserver watches for logo elements recreated by YouTube and reapplies the visual change when appropriate.

The script modifies the page's logo markup; it does not change any account or subscription data.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-4"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Premium Logo` |
| Version | `1.0.0` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Premium_Logo` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `setTimeout`, `trustedTypes`

Example DOM selectors: `svg`, `ytd-logo`, `ytd-logo > yt-icon > span > div`, `#avatar-btn`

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

### Trusted Types Note

The current source includes a pass-through default Trusted Types policy when the browser exposes the relevant API and no default policy exists.

This is a compatibility measure in the source, not a Premium-logo requirement. A pass-through policy can affect the page's Trusted Types enforcement posture. Review this behavior before deploying the script in environments that rely on strict Trusted Types protections.

<a id="chapter-privacy-2"></a>

### Privacy and Data Handling

- No account credentials are collected.
- No external service is contacted.
- No network request is initiated.
- No account or subscription setting is changed.
- The script reads page state to decide whether to apply a visual logo replacement.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets `www.youtube.com` and depends on the current logo SVG, account/avatar indicators and sign-in link structure.

YouTube may change the logo renderer or account controls. Such changes can prevent the replacement from being applied.

<a id="chapter-limits-2"></a>

### Limitations

1. **Visual only:** It does not grant Premium access.
2. **Signed-in condition:** The replacement is skipped when a sign-in link is detected.
3. **Selector dependency:** Logo and account selectors may change.
4. **No subscription check:** The script does not verify whether the signed-in account actually has Premium.
5. **Trusted Types behavior:** The pass-through policy may weaken enforcement and should be reviewed.
6. **No configuration:** The current version does not provide a settings panel.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The logo does not change**

- Confirm that the userscript is enabled.
- Reload YouTube while signed in.
- Check whether the current page exposes the expected logo SVG and account state.
- Inspect whether YouTube changed the logo markup.

**The logo changes while signed out**

Review the sign-in state selector and the current page's account controls. The replacement is intended to be skipped when a sign-in link is present.

**The logo returns to its original appearance**

YouTube may have recreated the logo element. The observer should detect the replacement, but changed markup may require a selector update.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open YouTube while signed in and compare the masthead logo. The targeted logo changes without changing account entitlements. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and described implementation. It does not claim live testing across every YouTube account state or page layout.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep the visual branding change distinct from actual Premium functionality.
- Recheck the signed-in/sign-out detection.
- Verify the SVG replacement against YouTube's current logo renderer.
- Review the Trusted Types policy separately from the logo logic.
- Avoid adding account or network permissions for a visual-only feature.
- Update this document when the logo artwork or detection behavior changes.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented Premium-style logo replacement for signed-in YouTube pages. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Premium-Logo.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. The source includes a Trusted Types compatibility snippet attributed in its comments to the Simple YouTube Age Restriction Bypass project. Refer to the source and repository license for applicable notices.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Premium-Logo.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
