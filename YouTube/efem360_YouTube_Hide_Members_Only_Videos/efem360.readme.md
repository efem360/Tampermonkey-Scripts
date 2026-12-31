<div align="center">

# ✦ efem360 YouTube Hide Members-Only Videos

**A userscript that hides YouTube video cards carrying a recognized "Members only" badge across supported desktop and mobile layouts.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.2](https://img.shields.io/badge/Version-1.0.2-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360.readme.tr.md)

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
  - [Detection Scope](#chapter-implementation-1)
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

Members-only videos can appear in YouTube feeds, search results, playlists and recommendation areas even when the current viewer cannot access them.

efem360 YouTube Hide Members-Only Videos scans supported video-card structures for a recognizable Members-only badge and hides the matching card.

The script changes the visible page layout only. It does not grant channel membership, unlock restricted playback, or change the viewer's account permissions.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Detects recognized Members-only labels on supported video cards.
- Hides matching cards in desktop YouTube layouts.
- Hides matching cards in mobile YouTube layouts.
- Supports multiple YouTube renderer structures.
- Checks badge text and accessibility label values.
- Processes content added after initial page load.
- Uses a MutationObserver to follow dynamic page updates.
- Runs early to reduce the time restricted cards remain visible.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.2`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js). The **Raw** button there opens the same installation file. This release does not declare development-branch `@updateURL` or `@downloadURL` entries. Use the installation source's own update mechanism for released versions.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Compare a card marked “Katıl’a özel” with a regular card.
2. **Expected result.** The recognized members-only card is hidden and the regular card stays visible.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Detection Scope

The source targets several video-card renderer types, including rich-item, video, grid, compact, playlist, reel and newer lockup-style structures, as well as mobile renderer variants.

For each candidate card, the script checks the relevant badge area for recognized Members-only text or accessible label values.

The exact renderer coverage depends on the current source selectors and the markup YouTube provides.

<a id="chapter-implementation-2"></a>

### How It Works

1. The userscript starts at `document-start`.
2. It observes the YouTube page content container.
3. It identifies supported video-card elements.
4. It checks badge text and accessibility labels.
5. When a Members-only badge is recognized, it hides the corresponding card.
6. A MutationObserver processes cards inserted during scrolling, navigation and feed updates.

The script does not need to retrieve membership data from an external service. It uses the badge information already rendered by YouTube.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Version | `1.0.2` |
| Execution timing | `document-start` |
| Grants | `none` |
| External API | None |
| Persistent storage | None |

<a id="chapter-implementation-4"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Katıla Özel Videoları Gizle` |
| Version | `1.0.2` |
| Matched URLs | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos` |
| Update URL | Not declared (managed through the stable publication source) |
| Download URL | Not declared (managed through the stable publication source) |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`

Example DOM selectors: `ytd-rich-item-renderer`, `yt-lockup-view-model`, `[hidden]`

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

- The script does not collect account information.
- It does not contact a project-owned server.
- It does not use an external membership lookup API.
- It does not store a list of channels or videos.
- It inspects labels already present in the YouTube page.
- Its action is limited to hiding matching DOM elements.

YouTube continues to control membership status, video access, and the information it sends to the browser.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script matches desktop and mobile YouTube web domains.

It depends on YouTube's current renderer names, badge text, accessibility labels and page-container structure. A new card renderer or a changed badge label may not be recognized until the script is updated.

<a id="chapter-limits-2"></a>

### Limitations

1. **Badge-dependent:** A card is hidden only when the script can recognize the Members-only label.
2. **No membership bypass:** The script does not grant access to members-only videos.
3. **No account changes:** It does not modify subscriptions, memberships or permissions.
4. **Renderer coverage:** Newly introduced or unusual card types may not be covered.
5. **Language variation:** Badge wording may differ by interface language or future YouTube changes.
6. **Dynamic content:** Newly inserted cards must be observed and processed.
7. **Visual filtering only:** Hiding a card does not remove the video from YouTube or change its availability.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**Members-only cards remain visible**

- Confirm that the userscript is enabled.
- Reload the page.
- Check whether the card visibly contains a Members-only badge.
- Inspect whether YouTube changed the badge text or renderer structure.

**A normal video is hidden**

The script relies on recognized badge text and accessibility labels. Check the card's visible label and report the page type and relevant console details.

**Filtering stops after scrolling**

YouTube may have changed the dynamic renderer or page container. Verify that the MutationObserver still receives changes and that the new card type is covered.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Compare a card marked “Katıl’a özel” with a regular card. The recognized members-only card is hidden and the regular card stays visible. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The 1.0.1 source body and 1.0.2 metadata candidate each passed **6/6** checks on a controlled local Firefox 162.0.2 test page: English/Turkish/German and mobile badges, ordinary/hidden/unrelated badge cards, late text/ARIA/badge changes, recycled cards, content-root replacement and owned-marker cleanup. No new live YouTube account, playback or userscript-manager acceptance test was performed.

<a id="chapter-verification-1"></a>

### Verification Status

This document describes the current source metadata and detection approach. It does not claim that every YouTube card renderer, language, or page type has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating the script:

- Keep the desktop and mobile renderer lists synchronized with the actual source.
- Prefer explicit badge matching over broad text matching.
- Verify that only the intended card is hidden.
- Recheck localized badge text after YouTube interface changes.
- Keep the distinction between hiding cards and bypassing membership access explicit.
- Update this document when renderer coverage or matching rules change.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Recognizes Turkish membership badges and cleans up observers and hidden-card classes when the preview module stops. |
| 1.0.2 | Retains existing runtime behavior; clarifies bilingual metadata and GPL-3.0-only licensing and removes development-branch update URLs. |
| 1.0.0 | Initial documented version with desktop/mobile card detection and dynamic Members-only filtering. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

**Copyright © 2026 Kemal Kalender (efem360).** Original project code is licensed under [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE).

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
