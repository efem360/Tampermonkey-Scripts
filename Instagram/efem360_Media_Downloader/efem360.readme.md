# Instagram Media Downloader

**Script:** `efem360-Instagram-Media-Downloader.js`  
**Platform:** Instagram  
**Version:** 2.6.0

## Problem addressed

Makes it easier to download photos and videos from Instagram posts and Reels without leaving Instagram. It adds a download control to the post action row and, on Reels pages, displays a floating download control at the bottom-right if an inline action-row button cannot be attached.

## What it changes on Instagram

- Adds a download icon to the action row containing a post's like, comment, and share controls.
- Creates a floating download button at the bottom-right of a Reels page when a suitable action row is not found.
- Attempts to use a captured media URL associated with the post shortcode.
- If no captured URL is available, falls back to the visible video source or the highest-resolution suitable image URL in `srcset`.
- Copies the current page URL to the clipboard if the media cannot be resolved.

## How it works

On startup, the script scans embedded page data. It then observes the page's `fetch` and `XMLHttpRequest` responses and extracts post shortcodes, video URLs, and image candidates from JSON payloads. Captured media URLs are stored in memory and associated with their post shortcodes.

When a download is requested, the script checks those records first. If no record is available, it attempts to resolve a URL from a visible video or image element in the post's DOM tree. For video it uses `currentSrc`; for images it prefers the `srcset` entry with the greatest width when available.

The script starts downloads through Tampermonkey's `GM_download` API. If that API reports an error or timeout, the media URL is copied to the clipboard and opened in a new tab. If no media URL can be resolved, the post page URL is copied instead.

## How to use

1. Install the script in Tampermonkey and reload Instagram.
2. Click the download icon in the action row beneath a post or Reels item.
3. If no inline button can be attached on a Reels page, use the floating download icon at the bottom-right.
4. If the download fails, the media URL is copied to the clipboard and opened in a new tab.
5. If the media URL cannot be resolved, the current page URL is copied to the clipboard.

## Scope and limitations

- The script matches `www.instagram.com` and `instagram.com`; it does not run in embedded frames.
- Adding the inline download button depends on Instagram's post DOM structure and its Like SVG label. Interface changes may prevent the button from being detected.
- The floating button on Reels pages is created only when an inline button cannot be attached to a suitable action row.
- For carousel posts, the script uses the first URL in the captured media list; it does not guarantee automatic selection of the currently visible slide.
- Media absent from observed network responses or not yet loaded may not be resolvable.
- Although the script contains capture variables for story and profile-picture URLs, this version has no user-facing controls or download actions for stories or profile pictures.
- Download behavior depends on Tampermonkey permissions, browser download settings, and Instagram/CDN availability.
- It uses the `unsafeWindow`, `GM_download`, `GM_openInTab`, and `GM_setClipboard` grants, with `@connect` permissions for Instagram and media CDN domains.
- It does not use a third-party API or remotely loaded script; it observes Instagram's own embedded data and network responses.
- It has no keyboard shortcuts, settings panel, or persistent user settings.

## Installation and updates

Make sure Tampermonkey is installed and enabled. Add the `efem360-Instagram-Media-Downloader.js` file in this folder to your userscript manager. Updates are retrieved from the `@updateURL` in the metadata header.

[Source file](./efem360-Instagram-Media-Downloader.js)
