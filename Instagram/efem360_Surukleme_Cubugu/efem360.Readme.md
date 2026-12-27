# Instagram Scrub Bar

**Script:** `efem360-Instagram-Surukleme-Cubugu.js`  
**Platform:** Instagram  
**Version:** 2.1.11

## Problem addressed

Instagram's feed and Reels players do not always provide convenient controls for seeking to an exact point or changing playback speed.

## What it changes on the platform

Adds a custom playback bar beneath supported video containers. It provides:

- Pointer-based scrubbing to seek backward or forward.
- A seek tooltip showing the target time and total duration.
- A separate visual indicator for the buffered portion.
- A playback-speed menu with **0.5x, 0.75x, 1x, 1.25x, 1.5x, and 2x** options.
- Two-second backward/forward seeking with the left and right arrow keys for the active video.

## How it works

The script discovers video elements and attaches a custom control bar to each eligible video container. Media events keep the playback position, buffered progress, and speed display synchronized. A MutationObserver detects dynamically inserted videos, while History API and popstate hooks track navigation within Instagram's single-page application. A periodic scan also checks for newly available videos.

Pointer events are handled during the capture phase to keep Instagram's native video controls from interfering with the custom bar.

## How to use

1. Install the script in a userscript manager such as Tampermonkey.
2. Open Instagram's home feed, Explore, Reels, a profile, or a post/video page.
3. Drag the custom bar beneath a video to seek to the desired position.
4. Open the speed control and select a playback rate.
5. With no text-entry field focused, use the left/right arrow keys to seek by two seconds in the active video.

## Scope and limitations

- The script is matched to Instagram's desktop web domains.
- It targets the home page, Explore, Reels, individual profile pages, and post/reel/video routes.
- It depends on Instagram's DOM structure and video-container layout. Instagram interface changes may affect placement or visibility.
- Playback speed and related state are kept in page memory; there is no persistent settings store or settings panel.
- If a video is paused when scrubbing ends, the script attempts to resume playback.
- It does not call external APIs or remote services.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Add the adjacent `efem360-Instagram-Surukleme-Cubugu.js` file to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-Instagram-Surukleme-Cubugu.js)
