<div align="center">

# ✦ efem360 Instagram Remove Bold Font

### Normalize Bold Text Across the Instagram Interface

**A lightweight CSS userscript that sets targeted Instagram text elements to regular font weight.**

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Version](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-Instagram-Remove-Bold-Font.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

</div>

---

## Overview

Instagram uses bold font weights to distinguish names, headings, labels, and selected interface elements. This userscript applies a broad CSS rule that normalizes the font weight of targeted elements to `400`.

It is a visual styling adjustment. It does not rewrite text, change page structure, or modify account data.

## What It Changes

The injected stylesheet applies:

`font-weight: 400 !important`

to the following groups:

- All descendants of `article` elements.
- All descendants of `main` elements.
- All descendants of elements with `role="dialog"`.
- `b` elements throughout the page.
- `strong` elements throughout the page.

The `!important` declaration is used to override many font-weight rules supplied by Instagram's own stylesheets.

## Visual Scope

Because the selectors are intentionally broad, the effect is not limited to post descriptions. It can also affect:

- Usernames.
- Headings.
- Button labels.
- Dialog text.
- Comment text.
- Other bold elements inside the targeted containers.

The result is a more uniform font weight, but some elements that Instagram intentionally emphasizes may lose their visual distinction.

## How It Works

1. The userscript starts at `document-start`.
2. It defines a compact CSS stylesheet.
3. It checks whether the Tampermonkey `GM_addStyle` function is available.
4. If available, it injects the CSS through that API.
5. Otherwise, it creates a `style` element and adds it to the document.
6. The browser applies the rules to matching elements, including matching elements added later.

The script does not need a MutationObserver because the CSS selectors apply automatically to newly inserted matching elements.

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Enable it for Instagram.
5. Reload Instagram.

[Install / open the userscript source](./efem360-Instagram-Remove-Bold-Font.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Declared grant | `GM_addStyle` |
| Frame behavior | `@noframes` |
| External libraries | None |
| Network requests | None initiated by the script |
| Persistent storage | None |

## Permissions and Privacy

The userscript declares `GM_addStyle` and contains a native style-element fallback.

It does not declare permissions for:

- Cross-origin requests.
- Page-context network interception.
- Clipboard access.
- File downloads.
- Persistent userscript storage.

The script does not collect, transmit, or store Instagram account information. Its only operation is to inject CSS into matching Instagram pages.

## Compatibility

The script matches the standard Instagram web hostnames declared in its metadata and excludes frames.

Its rules depend on common semantic elements and the current Instagram page structure. If Instagram changes the structure or moves content outside the targeted containers, the visual effect may change.

## Limitations

1. **Broad selectors:** The rules affect all descendants of the selected containers, not only content that appears excessively bold.
2. **Global semantic selectors:** `b` and `strong` are also targeted outside the main containers.
3. **Visual-only behavior:** The script does not change the actual text or any account data.
4. **No configuration:** The current version has no per-area exclusions or settings panel.
5. **No persistent state:** No user preference is saved.
6. **Website changes:** Changes to the DOM can affect the scope of the selectors.
7. **Accessibility and hierarchy:** Some visual emphasis may be reduced because intentionally bold elements are normalized.

## Troubleshooting

**Bold text is still visible**

- Confirm that the userscript is enabled.
- Reload the Instagram page.
- Inspect whether the element is inside one of the targeted containers or is a `b`/`strong` element.
- Check whether another stylesheet or browser extension overrides the injected rule.

**Some labels are now too light**

This is expected for elements covered by the broad selectors. Disable the userscript to restore Instagram's original font-weight styling. The current version does not provide per-element controls.

## Development Notes

When adjusting this script:

- Keep the selector scope explicit.
- Consider the visual impact on headings, names, buttons, and dialog content.
- Avoid adding network or storage permissions for a CSS-only feature.
- Verify the fallback path when `GM_addStyle` is unavailable.
- Update this document if the target selectors or styling behavior changes.

## Verification Status

This document reflects the current CSS and metadata. It does not claim a live test against every Instagram page or browser configuration.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented version that normalizes targeted text to font weight 400. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Project Links

- [Userscript source](./efem360-Instagram-Remove-Bold-Font.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
