# Disable YouTube Autoplay

**Script:** `efem360-YouTube-Otomatik-Oynatmayi-Kapat.js`  
**Platform:** YouTube

## Problem addressed

Playlists, channel trailers, home-page previews and Shorts may start without an explicit user action.

## What it changes on the platform

Attempts to disable autoplay for playlists, channel trailers, home-page previews and Shorts.

## How it works

Observes video/preview elements and autoplay controls, then prevents supported items from starting automatically. A MutationObserver follows newly inserted content.

## How to use

Open YouTube. The script automatically blocks autoplay in the supported areas; there is no panel or shortcut.

## Scope and limitations

Covers only the autoplay scenarios handled in the source. Changes to YouTube playback behavior may leave some content types unaffected.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Otomatik-Oynatmayi-Kapat.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Otomatik-Oynatmayi-Kapat.js)
