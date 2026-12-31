<div align="center">

# ✦ efem360 Instagram Remove Bold Font

**A lightweight CSS userscript that sets targeted Instagram text elements to regular font weight.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Remove_Bold_Font/efem360.readme.tr.md)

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
  - [What It Changes](#chapter-implementation-1)
  - [Visual Scope](#chapter-implementation-2)
  - [How It Works](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Development Notes](#chapter-implementation-5)
  - [Source-Level Technical Reference](#chapter-implementation-6)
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

Instagram uses bold font weights to distinguish names, headings, labels, and selected interface elements. This userscript applies a broad CSS rule that normalizes the font weight of targeted elements to `400`.

It is a visual styling adjustment. It does not rewrite text, change page structure, or modify account data.


---

<a id="guide-features"></a>

## ✨ 2. Features


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-start` |
| Requested grants | `GM_addStyle` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Compare a caption and a dialog before and after enabling the script.
2. **Expected result.** Targeted bold text uses the normal weight and remains readable.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### What It Changes

The injected stylesheet applies:

`font-weight: 400 !important`

to the following groups:

- All descendants of `article` elements.
- All descendants of `main` elements.
- All descendants of elements with `role="dialog"`.
- `b` elements throughout the page.
- `strong` elements throughout the page.

The `!important` declaration is used to override many font-weight rules supplied by Instagram's own stylesheets.

<a id="chapter-implementation-2"></a>

### Visual Scope

Because the selectors are intentionally broad, the effect is not limited to post descriptions. It can also affect:

- Usernames.
- Headings.
- Button labels.
- Dialog text.
- Comment text.
- Other bold elements inside the targeted containers.

The result is a more uniform font weight, but some elements that Instagram intentionally emphasizes may lose their visual distinction.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript starts at `document-start`.
2. It defines a compact CSS stylesheet.
3. It checks whether the Tampermonkey `GM_addStyle` function is available.
4. If available, it injects the CSS through that API.
5. Otherwise, it creates a `style` element and adds it to the document.
6. The browser applies the rules to matching elements, including matching elements added later.

The script does not need a MutationObserver because the CSS selectors apply automatically to newly inserted matching elements.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `1.0.1` |
| Execution timing | `document-start` |
| Declared grant | `GM_addStyle` |
| Frame behavior | `@noframes` |
| External libraries | None |
| Network requests | None initiated by the script |
| Persistent storage | None |

<a id="chapter-implementation-5"></a>

### Development Notes

When adjusting this script:

- Keep the selector scope explicit.
- Consider the visual impact on headings, names, buttons, and dialog content.
- Avoid adding network or storage permissions for a CSS-only feature.
- Verify the fallback path when `GM_addStyle` is unavailable.
- Update this document if the target selectors or styling behavior changes.

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Instagram Kalın Yazı Kaldırma` |
| English name | `efem360 Instagram Remove Bold Font` |
| License | `GPL-3.0` |
| Version | `1.0.1` |
| Matched URLs | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `GM_addStyle` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Remove_Bold_Font` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js` |

#### Browser APIs Used in the Source

No additional browser API pattern was found in the source scan.

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

#### DOM Integration Points

No fixed DOM selector was found as a source string.

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

#### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

No additional `@connect` permission is declared. This alone does not make a claim about ordinary requests to the page's own origin.
No `@require` dependency is declared in metadata.

#### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | not declared |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Permissions and Privacy

The userscript declares `GM_addStyle` and contains a native style-element fallback.

It does not declare permissions for:

- Cross-origin requests.
- Page-context network interception.
- Clipboard access.
- File downloads.
- Persistent userscript storage.

The script does not collect, transmit, or store Instagram account information. Its only operation is to inject CSS into matching Instagram pages.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script matches the standard Instagram web hostnames declared in its metadata and excludes frames.

Its rules depend on common semantic elements and the current Instagram page structure. If Instagram changes the structure or moves content outside the targeted containers, the visual effect may change.

<a id="chapter-limits-2"></a>

### Limitations

1. **Broad selectors:** The rules affect all descendants of the selected containers, not only content that appears excessively bold.
2. **Global semantic selectors:** `b` and `strong` are also targeted outside the main containers.
3. **Visual-only behavior:** The script does not change the actual text or any account data.
4. **No configuration:** The current version has no per-area exclusions or settings panel.
5. **No persistent state:** No user preference is saved.
6. **Website changes:** Changes to the DOM can affect the scope of the selectors.
7. **Accessibility and hierarchy:** Some visual emphasis may be reduced because intentionally bold elements are normalized.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**Bold text is still visible**

- Confirm that the userscript is enabled.
- Reload the Instagram page.
- Inspect whether the element is inside one of the targeted containers or is a `b`/`strong` element.
- Check whether another stylesheet or browser extension overrides the injected rule.

**Some labels are now too light**

This is expected for elements covered by the broad selectors. Disable the userscript to restore Instagram's original font-weight styling. The current version does not provide per-element controls.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Compare a caption and a dialog before and after enabling the script. Targeted bold text uses the normal weight and remains readable. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current CSS and metadata. It does not claim a live test against every Instagram page or browser configuration.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Greasy Fork publication

[Stable release and verification plan](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Remove_Bold_Font/GREASY-FORK.md). Four offline automated regression tests passed for this source candidate; version 1.0.1 is published on [Greasy Fork](https://greasyfork.org/scripts/613713), using the stable GitHub source; fresh userscript-manager acceptance was not completed.

### Version History

| Version | Notes |
|---|---|
| 1.0.1 | Greasy Fork release: GPL-3.0 and English metadata; CSS behaviour unchanged. Four controlled tests passed; published from the stable source. |
| 1.0.0 | Initial documented version that normalizes targeted text to font weight 400. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Remove_Bold_Font/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
