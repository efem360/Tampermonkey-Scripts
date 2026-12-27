# YouTube Viewer Mode

**Script:** `efem360-YouTube-Izleyici-Modu.js`  
**Platform:** YouTube

## Problem addressed

Creator links such as Studio, Upload and Create may remain visible in the viewer interface.

## What it changes on the platform

Hides Studio, upload and creation links/interface elements. Navigating to `/studio`, `/upload` or `/create` redirects to the YouTube home page.

## How it works

Scans link URLs, aria-label/title attributes and visible text, then applies a hiding class to matches. A MutationObserver also scans newly inserted elements.

## How to use

Open YouTube; creator-entry links are hidden automatically. Direct navigation to Studio/upload/create routes returns to the home page.

## Scope and limitations

Text matching uses `create`, `oluştur`, `upload` and `video yükle`; other elements containing these terms may also be hidden. Matches www.youtube.com only.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Izleyici-Modu.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Izleyici-Modu.js)
