<div align="center">

# ✦ efem360 Instagram Feed and Post Expander

**A CSS-focused userscript that expands selected Instagram desktop content containers to use more of the available viewport width.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.2](https://img.shields.io/badge/Version-1.0.2-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Stable distribution source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Feed_and_Post_Expander/efem360.readme.tr.md)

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
  - [Layout Areas](#chapter-implementation-1)
  - [How the Script Works](#chapter-implementation-2)
  - [Metadata and Runtime](#chapter-implementation-3)
  - [Development Notes](#chapter-implementation-4)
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

Instagram uses width limits and nested containers to position feed items, post details, captions, comments, and profile content. On some desktop layouts, these constraints leave unused horizontal space around the content.

efem360 Instagram Feed and Post Expander injects a stylesheet that relaxes selected maximum-width rules and sets selected content areas to use the available width.

The script is presentation-only. It does not change the underlying post, caption, comment, profile, or media data.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Relaxes selected maximum-width constraints on Instagram content containers.
- Sets selected feed and post containers to `width: 100%`.
- Expands selected article content and comment areas.
- Applies minimum-width rules to selected post content structures.
- Includes selectors for profile and individual post layouts.
- Uses a CSS stylesheet rather than repeatedly editing individual DOM nodes.
- Uses `GM_addStyle` when available and a native style-element fallback otherwise.
- Runs at document start so the layout rules can be applied early.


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
2. Use the **Install this script** button on its Greasy Fork listing. To review the distributed code first, open the script in the stable distribution branch.
3. If your manager opens an installer, review the script name, version `1.0.2`, site matches and grants before confirming. If the manager does not open the installer, confirm that your userscript manager is enabled.
4. Reload a matching page and try the [usage scenario](#guide-usage).

Version 1.0.2 does not self-update directly from the development branch. Updates for a Greasy Fork installation are handled by the userscript manager and listing; the [stable source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js) is reserved for distribution.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Compare the feed, a standalone post and a profile at the same width.
2. **Expected result.** Supported content areas expand.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Layout Areas

The stylesheet targets several groups of Instagram elements.

#### Feed and Main Content Containers

Selected nested layout containers receive:

- `max-width: inherit !important`
- `width: 100% !important`

These declarations remove some fixed or capped widths from the targeted elements.

#### Article and Post Content

The stylesheet targets selected descendants of `article` elements and applies minimum-width or full-width rules to supported content structures.

This is intended to provide more horizontal room for the post and its adjacent content areas. The exact result depends on the DOM structure rendered by Instagram.

#### Profile and Post Views

Additional selectors target layout containers used in profile and individual post contexts. The script does not create a new layout panel or move post data into a separate interface.

<a id="chapter-implementation-2"></a>

### How the Script Works

1. The userscript starts at `document-start`.
2. It defines a CSS string containing Instagram-specific selectors.
3. It checks whether `GM_addStyle` is available.
4. If available, it injects the stylesheet through the userscript manager API.
5. Otherwise, it creates a `style` element and appends it to the document head or document element.
6. The browser applies the rules whenever matching elements are rendered, including elements added later by Instagram's single-page application.

Because the stylesheet remains attached to the page, the script does not need a continuous DOM scan to reapply the same CSS declarations.

<a id="chapter-implementation-3"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `1.0.2` |
| Execution timing | `document-start` |
| Declared grant | `GM_addStyle` |
| Frame behavior | `@noframes` |
| External libraries | None |
| Network requests | None initiated by the script |
| Persistent storage | None |

<a id="chapter-implementation-4"></a>

### Development Notes

When updating the stylesheet:

- Prefer narrow selectors tied to the intended layout area.
- Verify that a selector still identifies the intended container.
- Avoid broad rules that unexpectedly affect unrelated dialogs or page controls.
- Recheck the `:has()` rules in supported browsers.
- Update this document when selectors, page coverage, or styling behavior changes.

<a id="chapter-implementation-5"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Instagram Akış ve Gönderi Genişletici` |
| Version | `1.0.2` |
| Matched URLs | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `GM_addStyle` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Feed_and_Post_Expander` |
| Update URL | Not declared; managed by distribution channel |
| Download URL | Not declared; managed by distribution channel |

#### Browser APIs Used in the Source

Uses `GM_addStyle`, or native `document.createElement('style')` and `appendChild`.

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

#### DOM Integration Points

The CSS uses `article` descendants, Instagram class chains and `:has()`; a specific width rule excludes elements with `role="dialog"`.

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

#### Storage and Data Flow

The script uses no userscript storage, localStorage or network requests.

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

### Permissions

The metadata declares `GM_addStyle`. The source also contains a fallback that creates a native `style` element when the manager API is unavailable.

The script does not declare storage, clipboard, download, cross-origin request, or page-context grants.

<a id="chapter-privacy-2"></a>

### Privacy and Data Handling

- No Instagram account data is collected by the script.
- No post or profile content is transmitted to a project server.
- No external API is called.
- No remote JavaScript is loaded.
- No local or remote settings store is used.
- The script changes CSS presentation within the matching page.

Instagram's own network and data processing remain unchanged by this stylesheet.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script matches the two Instagram web host patterns listed in the metadata. It is intended for the regular web interface and excludes frames.

The CSS relies on Instagram's current class names, nested containers, and article structure. Those selectors are implementation details of the website and may change without notice.

The stylesheet also uses the CSS `:has()` relational selector. Browser support for this selector is required for the rules that contain it to take effect.

<a id="chapter-limits-2"></a>

### Limitations

1. **Selector dependency:** A renamed or removed Instagram class can prevent a specific rule from matching.
2. **Layout variation:** Feed, profile, post, and dialog layouts may use different DOM structures.
3. **Responsive behavior:** Expanding content does not guarantee an ideal layout at every viewport width.
4. **No content modification:** The script changes presentation, not the actual post or profile data.
5. **No settings panel:** The current implementation has no user-facing configuration interface.
6. **No persistent preferences:** The script does not save user-selected layout settings.
7. **No guarantee of future compatibility:** Instagram may change its CSS classes and layout at any time.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The page width does not change**

- Confirm that the script is enabled.
- Reload Instagram after enabling it.
- Check whether the current page uses one of the targeted layout structures.
- Inspect whether Instagram has changed the class names used by the stylesheet.

**Some areas expand but others do not**

The rules target specific selectors rather than every container on the site. Different Instagram page types may use different markup.

**The layout looks too wide**

Disable the userscript to return to Instagram's original width constraints. The current version does not provide per-section width controls.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Compare the feed, a standalone post and a profile at the same width. Supported content areas expand. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

Use this checklist to verify live layout behavior. Version 1.0.2 retains the previous runtime; style injection and the native fallback were verified in a controlled environment.

<a id="chapter-verification-1"></a>

### Verification Status

This documentation reflects the CSS and metadata in the current source file. It does not claim that the selectors have been tested against every Instagram page type or browser.

A source-level review cannot guarantee that the current Instagram website still uses all of the targeted classes.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.2 | Declared GPL-3.0-only, added English metadata and aligned update delivery; CSS and runtime unchanged. |
| 1.0.1 | Fixed JavaScript parsing so the stylesheet can load. |
| 1.0.0 | Initial documented stylesheet for expanding selected Instagram feed, post, and profile content areas. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Feed_and_Post_Expander/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Distributed under GPL-3.0-only; the repository license and userscript metadata describe the terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
