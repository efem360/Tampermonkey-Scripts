# Instagram Remove Bold Font

A CSS-based Tampermonkey userscript that normalizes bold and heavy text weights in the Instagram interface.

## What it does

- Forces the font weight of every descendant inside article elements to 400.
- Forces the font weight of every descendant inside main elements to 400.
- Forces the font weight of every descendant inside open dialog containers to 400.
- Also targets b and strong elements throughout the page, including those outside the containers above.
- Uses !important so the rules override Instagram's font-weight declarations in the targeted elements.
- Injects the stylesheet through Tampermonkey's GM_addStyle API, with a style-element fallback when that API is unavailable.

## How it works

The userscript attempts to inject its CSS at document-start. It does not modify individual DOM elements or alter text content; it applies font-weight rules through a stylesheet.

## Usage

Once installed, it runs automatically on Instagram pages. No manual action or configuration is required.

## Scope and limitations

- All descendants of article, main, and role="dialog" containers are targeted.
- b and strong elements are targeted separately, even outside those containers.
- As a result, usernames, headings, button labels, and other elements that are intentionally bold may also appear at regular weight.
- The selectors depend on Instagram's DOM structure; interface changes may affect which elements are covered.
- The script changes visual font weight only. It does not modify text, account data, or Instagram requests.

## Technical details

- Matches: https://www.instagram.com/* and https://instagram.com/*
- Version: 1.0.0
- Run at: document-start
- Grant: GM_addStyle
- Excludes frames: @noframes
- Does not use external services, network requests, storage, or third-party scripts.

## Source file

[Open the JavaScript file](./efem360-Instagram-Kalin-Yazi-Kaldirma.js)
