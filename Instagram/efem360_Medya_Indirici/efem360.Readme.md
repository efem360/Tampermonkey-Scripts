# Instagram Media Downloader

**Script:** `efem360-Instagram-Medya-Indirici.js`  
**Platform:** Instagram  
**Version:** 2.5.0

## Problem addressed

Makes it easier to download photos and videos from Instagram posts and Reels, including individual media items in carousel posts, without leaving the page.

## What it changes on Instagram

- Adds a download-icon button to the action row containing a post's like, comment, and share controls.
- Attempts to resolve the post's media URL from Instagram data captured by the script.
- For carousel posts, evaluates captured media items associated with the post and the visible image or video element.
- If no media URL can be resolved, copies the current page URL to the clipboard.

## How it works

On startup, the script scans relevant initial page data. It then observes responses from the page's `fetch` and `XMLHttpRequest` calls and extracts post shortcodes, video variants, and image candidates from JSON payloads. Discovered media URLs are stored in memory and associated with their post shortcode.

When a download is requested, the script first checks the captured media URLs. If none is available, it falls back to the visible video source or the `srcset` URL of a high-resolution image inside the post. It uses Tampermonkey's `GM_download` API first. If that fails, it copies the media URL to the clipboard and opens it in a new tab.

## How to use

1. Install the script in Tampermonkey and reload Instagram.
2. Click the download icon in the action row containing the like, comment, and share controls beneath a post or Reels item.
3. If the download cannot be completed, the media URL is copied to the clipboard and opened in a new tab.
4. If the script cannot resolve the media, it copies the post page URL instead.

## Scope and limitations

- The script is matched to the `www.instagram.com` and `instagram.com` desktop web domains.
- The download button is attached to a post action row containing Instagram's like/Like icon. Changes to Instagram's DOM or accessibility labels may prevent the button from being added.
- Media that has not loaded or is absent from the observed network responses may not be resolvable.
- Carousel selection relies on captured post data and visible media elements; the correct slide cannot be guaranteed across every Instagram interface version.
- Download behavior depends on Tampermonkey permissions, browser download settings, and Instagram/CDN availability.
- It uses the `unsafeWindow`, `GM_download`, `GM_openInTab`, and `GM_setClipboard` grants, with connect permissions for Instagram and media CDN domains.
- It has no keyboard shortcuts, profile-picture download control, persistent settings, or settings panel.
- It does not use a third-party API or remotely loaded script; it observes Instagram's own page responses.

## Installation and updates

Make sure Tampermonkey is installed and enabled. Add the `efem360-Instagram-Medya-Indirici.js` file in this folder to your userscript manager. Updates are retrieved from the `@updateURL` in the metadata header.

[Source file](./efem360-Instagram-Medya-Indirici.js)
