<div align="center">

# ✦ efem360 Instagram Feed and Post Expander

### Wider Feed, Post and Profile Content Areas

**A CSS-focused userscript that expands selected Instagram desktop content containers to use more of the available viewport width.**

The script changes layout constraints only. It does not download content, alter account data, or change Instagram's network requests.

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)
[![Version](https://img.shields.io/badge/Version-1.0.1?style=for-the-badge)](./efem360-Instagram-Feed-and-Post-Expander.js)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

Instagram uses width limits and nested containers to position feed items, post details, captions, comments, and profile content. On some desktop layouts, these constraints leave unused horizontal space around the content.

efem360 Instagram Feed and Post Expander injects a stylesheet that relaxes selected maximum-width rules and sets selected content areas to use the available width.

The script is presentation-only. It does not change the underlying post, caption, comment, profile, or media data.

<a id="guide-features"></a>

## Main Features

- Relaxes selected maximum-width constraints on Instagram content containers.
- Sets selected feed and post containers to `width: 100%`.
- Expands selected article content and comment areas.
- Applies minimum-width rules to selected post content structures.
- Includes selectors for profile and individual post layouts.
- Uses a CSS stylesheet rather than repeatedly editing individual DOM nodes.
- Uses `GM_addStyle` when available and a native style-element fallback otherwise.
- Runs at document start so the layout rules can be applied early.

## Layout Areas

The stylesheet targets several groups of Instagram elements.

### Feed and Main Content Containers

Selected nested layout containers receive:

- `max-width: inherit !important`
- `width: 100% !important`

These declarations remove some fixed or capped widths from the targeted elements.

### Article and Post Content

The stylesheet targets selected descendants of `article` elements and applies minimum-width or full-width rules to supported content structures.

This is intended to provide more horizontal room for the post and its adjacent content areas. The exact result depends on the DOM structure rendered by Instagram.

### Profile and Post Views

Additional selectors target layout containers used in profile and individual post contexts. The script does not create a new layout panel or move post data into a separate interface.

## How the Script Works

1. The userscript starts at `document-start`.
2. It defines a CSS string containing Instagram-specific selectors.
3. It checks whether `GM_addStyle` is available.
4. If available, it injects the stylesheet through the userscript manager API.
5. Otherwise, it creates a `style` element and appends it to the document head or document element.
6. The browser applies the rules whenever matching elements are rendered, including elements added later by Instagram's single-page application.

Because the stylesheet remains attached to the page, the script does not need a continuous DOM scan to reapply the same CSS declarations.

<a id="guide-installation"></a>

## Installation

1. Install a userscript manager in your browser.
2. Open the source file linked below.
3. Add the userscript to your manager.
4. Enable it for Instagram.
5. Reload the Instagram page.

[Install / open the userscript source](./efem360-Instagram-Feed-and-Post-Expander.js)

## Metadata and Runtime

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

## Permissions

The metadata declares `GM_addStyle`. The source also contains a fallback that creates a native `style` element when the manager API is unavailable.

The script does not declare storage, clipboard, download, cross-origin request, or page-context grants.

## Privacy and Data Handling

- No Instagram account data is collected by the script.
- No post or profile content is transmitted to a project server.
- No external API is called.
- No remote JavaScript is loaded.
- No local or remote settings store is used.
- The script changes CSS presentation within the matching page.

Instagram's own network and data processing remain unchanged by this stylesheet.

## Compatibility

The script matches the two Instagram web host patterns listed in the metadata. It is intended for the regular web interface and excludes frames.

The CSS relies on Instagram's current class names, nested containers, and article structure. Those selectors are implementation details of the website and may change without notice.

The stylesheet also uses the CSS `:has()` relational selector. Browser support for this selector is required for the rules that contain it to take effect.

<a id="guide-limits"></a>

## Limitations

1. **Selector dependency:** A renamed or removed Instagram class can prevent a specific rule from matching.
2. **Layout variation:** Feed, profile, post, and dialog layouts may use different DOM structures.
3. **Responsive behavior:** Expanding content does not guarantee an ideal layout at every viewport width.
4. **No content modification:** The script changes presentation, not the actual post or profile data.
5. **No settings panel:** The current implementation has no user-facing configuration interface.
6. **No persistent preferences:** The script does not save user-selected layout settings.
7. **No guarantee of future compatibility:** Instagram may change its CSS classes and layout at any time.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The page width does not change**

- Confirm that the script is enabled.
- Reload Instagram after enabling it.
- Check whether the current page uses one of the targeted layout structures.
- Inspect whether Instagram has changed the class names used by the stylesheet.

**Some areas expand but others do not**

The rules target specific selectors rather than every container on the site. Different Instagram page types may use different markup.

**The layout looks too wide**

Disable the userscript to return to Instagram's original width constraints. The current version does not provide per-section width controls.

## Development Notes

When updating the stylesheet:

- Prefer narrow selectors tied to the intended layout area.
- Verify that a selector still identifies the intended container.
- Avoid broad rules that unexpectedly affect unrelated dialogs or page controls.
- Recheck the `:has()` rules in supported browsers.
- Update this document when selectors, page coverage, or styling behavior changes.

## Verification Status

This documentation reflects the CSS and metadata in the current source file. It does not claim that the selectors have been tested against every Instagram page type or browser.

A source-level review cannot guarantee that the current Instagram website still uses all of the targeted classes.

## Version History

| Version | Notes |
|---|---|
| 1.0.1 | Fixed JavaScript parsing so the stylesheet can load. |
| 1.0.0 | Initial documented stylesheet for expanding selected Instagram feed, post, and profile content areas. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and the userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Instagram Akış ve Gönderi Genişletici` |
| Version | `1.0.1` |
| Matched URLs | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `GM_addStyle` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Feed_and_Post_Expander` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js` |

### Browser APIs Used in the Source

No additional browser API pattern was found in the source scan.

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

### DOM Integration Points

No fixed DOM selector was found as a source string.

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

No additional `@connect` permission is declared. This alone does not make a claim about ordinary requests to the page's own origin.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./efem360-Instagram-Feed-and-Post-Expander.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
