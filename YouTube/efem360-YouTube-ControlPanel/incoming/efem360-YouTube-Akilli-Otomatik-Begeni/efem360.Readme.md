# YouTube Smart Auto Like

**Script:** `efem360-YouTube-Akilli-Otomatik-Begeni.js`  
**Platform:** YouTube

## Problem addressed

Liking a video after watching a chosen percentage requires monitoring playback and clicking the button manually.

## What it changes on the platform

Automatically likes a video when its watched percentage reaches a configured threshold; displays the target on the player bar and tracks statistics.

## How it works

Calculates the watched percentage from player timing, then clicks YouTube's Like button when the threshold is reached. The threshold and statistics are stored by the userscript manager.

## How to use

On a video page, set the target percentage through the script's menu or panel. The Like action is submitted when the threshold is reached.

## Scope and limitations

This performs a real Like on your account. The default threshold is 50%; disable the script or change the threshold to avoid unwanted interactions.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Akilli-Otomatik-Begeni.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Akilli-Otomatik-Begeni.js)
