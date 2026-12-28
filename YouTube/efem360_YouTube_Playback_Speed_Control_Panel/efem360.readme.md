# YouTube Playback Speed Panel

**Script:** `efem360-YouTube-Playback-Speed-Control-Panel.js`  
**Platform:** YouTube

## Problem addressed

Selecting a precise playback speed through YouTube's built-in menu can require several steps.

## What it changes on the platform

Adds player-bar speed buttons in 0.5x increments up to 5.0x.

## How it works

Adds controls to the player bar and applies the selected value to the video's `playbackRate`. A MutationObserver restores the controls if the player is rebuilt.

## How to use

Open a video and select a speed using the buttons added to the player bar.

## Scope and limitations

Depends on YouTube's player DOM. Very high playback speeds are subject to browser video-element limitations.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Playback-Speed-Control-Panel.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Playback-Speed-Control-Panel.js)
