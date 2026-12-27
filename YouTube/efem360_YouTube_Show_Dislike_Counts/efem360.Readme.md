# Show YouTube Dislike Counts

**Script:** `efem360-YouTube-Begenmeme-Sayilarini-Goster.js`  
**Platform:** YouTube

## Problem addressed

The standard YouTube interface omits dislike counts, so viewers cannot see the full vote distribution.

## What it changes on the platform

Displays estimated Return YouTube Dislike counts on YouTube video and Shorts pages.

## How it works

Finds the video ID and Like area, retrieves the corresponding estimate and inserts it into the page. A MutationObserver rebuilds the indicator after navigation.

## How to use

Open a YouTube video page. The estimated dislike count appears automatically near the Like controls; there is no panel or shortcut.

## Scope and limitations

This is not official YouTube data; it is an estimate from Return YouTube Dislike. Service access and YouTube DOM changes affect availability.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Begenmeme-Sayilarini-Goster.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js)
