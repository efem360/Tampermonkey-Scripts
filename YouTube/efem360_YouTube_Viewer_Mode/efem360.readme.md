<div align="center">

# ✦ efem360 YouTube Viewer Mode

**A userscript that locally hides selected YouTube Studio, Upload and Create shortcuts, without changing navigation or account permissions.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js)
[![License](https://img.shields.io/badge/License-GPL--3.0-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360.readme.tr.md)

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
  - [Hidden Interface Elements](#chapter-implementation-1)
  - [Direct Route Handling](#chapter-implementation-2)
  - [How It Works](#chapter-implementation-3)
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

YouTube's interface can display creator-oriented entry points such as Studio, Upload and Create. Users who only want to browse and watch content may prefer to hide those controls.

efem360 YouTube Viewer Mode locally hides selected creator-entry links and controls without redirecting direct navigation.

This is an interface restriction applied in the browser. It does not remove creator permissions from the account or change the user's YouTube role.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Hides links whose destinations begin with `/studio`, `/upload` or `/create`.
- Checks selected aria-label, title and visible-text values for creator-related labels.
- Uses a CSS class to hide matching elements.
- Scans the initial page.
- Observes dynamically inserted elements with a MutationObserver.
- Does not redirect or restrict direct visits to creator routes.
- Requires no external API or persistent storage.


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
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open YouTube while signed in and compare creator entry points.
2. **Expected result.** Targeted creator controls are hidden while ordinary viewing remains available.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Hidden Interface Elements

The source checks links and selected elements for:

- Studio routes.
- Upload routes.
- Create routes.
- Exact English and Turkish creator-control labels, rather than broad substring matches.

Matching is limited to interactive controls; ordinary video links are not hidden by their title.

<a id="chapter-implementation-2"></a>

### Direct Route Handling

The script recognizes creator shortcuts to:

- `/studio`
- `/upload`
- `/create`

These links are visually hidden. Opening these URLs manually is not redirected.

The script does not change Studio or upload functionality, account permissions or server access.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript starts after document idle.
2. It injects a CSS class that hides elements marked by the script.
3. It scans the current page for matching links and labels.
4. Matching elements receive the hiding class.
5. A MutationObserver scans elements added later.
6. It rechecks changed href, title or aria-label attributes and restores controls that no longer match.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://www.youtube.com/*` |
| Version | `1.0.1` |
| Execution timing | `document-idle` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube İzleyici Modu` |
| Version | `1.0.1` |
| Matched URLs | `https://www.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Viewer_Mode` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `a[href]`, `button`, `[role="button"]`, `[role="menuitem"]`, `yt-icon-button`.

#### Storage, Network, and Dependencies

Literal storage keys: No literal-key storage call was found.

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

- No account information is collected.
- No external service is contacted.
- No network request is initiated.
- No user preference is stored.
- The script reads link destinations and selected page labels to hide matching elements.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The userscript targets `www.youtube.com`.

It depends on YouTube's current link routes, aria-label/title attributes and visible text. The creator interface may change its wording or navigation structure.

<a id="chapter-limits-2"></a>

### Limitations

1. **Text matching:** Exact English/Turkish creator-control labels may miss other languages or changed YouTube labels.
2. **Route scope:** Only creator shortcuts are hidden, with no redirection or access restriction.
3. **DOM dependency:** YouTube may change link structures or labels.
4. **Browser-side only:** The script does not change account permissions or server-side access.
5. **No settings panel:** The current version does not expose an allowlist or per-control configuration.
6. **No persistent preferences:** No user settings are stored.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**Creator links remain visible**

- Confirm that the userscript is enabled.
- Reload YouTube.
- Check the link destination, aria-label, title and visible text.
- Inspect whether YouTube changed the creator navigation elements.

**An unrelated element is hidden**

Check the matching link destination or exact control label; report unusual false positives.

**Direct Studio navigation still works**

This is expected: Viewer Mode is a local display preference, not an access restriction.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open YouTube while signed in and compare creator entry points. Targeted creator controls are hidden while ordinary viewing remains available. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. Version 1.0.1 passed source syntax and narrow mocked control-matching checks; no new live site or cross-manager runtime test was performed.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and behavior. It does not claim live testing across every YouTube account, locale or navigation state.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep creator shortcut matching explicit.
- Review exact text matching to avoid hiding unrelated controls.
- Recheck the creator link selectors after YouTube UI updates.
- Preserve manual navigation and account functions.
- Update this document when route coverage or matching keywords change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Narrowed creator matching; preserved manual navigation, restored reused controls and declared GPL-3.0-only. |
| 1.0.0 | Initial documented viewer-mode filtering and creator-route redirect. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0-only. Refer to the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
