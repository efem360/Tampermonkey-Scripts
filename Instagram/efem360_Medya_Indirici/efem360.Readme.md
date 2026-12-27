# Instagram Media Downloader

**Script:** `efem360-Instagram-Medya-Indirici.js`  
**Platform:** Instagram  
**Version:** 2.4.0

## Problem addressed

Makes it easier to download photos and videos from Instagram posts and Reels, individual items in carousel posts, and profile pictures.

## What it changes on Instagram

- Adds a download-icon button to the action row containing a post's like, comment, and share controls.
- Attempts to locate and download the image or video associated with that post.
- Selects the currently displayed slide in carousel posts.
- Provides **Alt+O** to attempt downloading media from the active post.
- Provides **Alt+P** to attempt downloading the current profile picture.
- Displays a brief status notification near the bottom of the page.

## How it works

The script observes Instagram page responses from `fetch` and `XMLHttpRequest`. It parses relevant JSON payloads for video variants, image candidates, post shortcodes, and profile-picture URLs, then keeps the discovered media references in temporary in-memory maps. When a download is requested, it checks the current video source or the captured media candidates and selects the highest-resolution available image candidate.

It first uses Tampermonkey's `GM_download` API. If that fails, it attempts a Blob download through CORS. If the browser blocks that route, it copies the media URL to the clipboard and opens it in a new tab.

## How to use

1. Install the script in Tampermonkey and reload Instagram.
2. Click the download icon in the action row beneath a post or Reels item.
3. Alternatively, press **Alt+O** while no text-entry field is focused to download media from the active post.
4. On a profile page, press **Alt+P** to download the profile picture.

## Scope and limitations

- The script is matched to Instagram's desktop web domains.
- Media references are discovered from network responses returned by Instagram. Media that has not loaded or is absent from those responses may not be available to the script.
- For carousel posts, the download button resolves the currently displayed slide.
- Download behavior depends on Tampermonkey permissions, browser download settings, and Instagram/CDN availability.
- It uses the `unsafeWindow`, `GM_download`, `GM_openInTab`, `GM_setClipboard`, and `GM_addStyle` grants, with connect permissions for Instagram and media CDN domains.
- It does not use a separate third-party API or remote script; it observes Instagram's own page responses.
- There is no persistent settings store or settings panel. Captured media references remain in page memory.

## Installation and updates

Make sure Tampermonkey is installed and enabled. Add the adjacent `efem360-Instagram-Medya-Indirici.js` file to your userscript manager. Updates are retrieved from the update URL in the metadata header.

[Source file](./efem360-Instagram-Medya-Indirici.js)
