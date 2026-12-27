# Instagram Feed & Posts Enlarger

Applies CSS width rules to reduce the narrow-container layout used by Instagram's desktop feed, individual posts, and profile content.

## Features

- Removes maximum-width constraints from selected feed and post containers.
- Expands the available width of post content, captions, and comment areas.
- Targets selected containers in profile and post views.
- Injects styles through Tampermonkey's `GM_addStyle` API, with a page-level `style` element fallback.
- Keeps the CSS rules active across Instagram's single-page navigation.

## Installation

[Open the JavaScript userscript](./efem360-Instagram-Akis-ve-Gonderi-Genisletici.js) and install it with Tampermonkey.

## Technical details

- Targets: `https://www.instagram.com/*` and `https://instagram.com/*`
- Execution: `document-start`
- Permission: `GM_addStyle`
- Does not run in frames: `@noframes`
- No external services, network requests, storage, or third-party scripts.

## Compatibility and limitations

The selectors depend on Instagram's class names and DOM structure. Instagram interface updates may invalidate some selectors, causing the corresponding width adjustments to stop applying. The stylesheet also uses the CSS `:has()` selector, supported by current Chromium-based browsers.

This userscript changes layout presentation only; it does not alter Instagram content or account functionality.
