# YouTube Dislike Counter

**Script:** `efem360-YouTube-Begenmeme-Sayaci.js`  
**Platform:** YouTube

## Problem addressed

The standard YouTube interface does not show dislike counts, leaving vote information incomplete.

## What it changes on the platform

Adds a dislike indicator to video and Shorts pages and manages vote transitions and display colors.

## How it works

Observes the video ID and Like-button state, creates the counter/indicator and updates it when the DOM changes. Preferences and required access data are stored by the userscript manager.

## How to use

Open a YouTube video or Shorts page. The script adds its indicators to the player area automatically; adjust display options in its panel if available.

## Scope and limitations

The displayed value is not an official YouTube count. It depends on Return YouTube Dislike data and service access; YouTube Music is excluded.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Begenmeme-Sayaci.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Begenmeme-Sayaci.js)
