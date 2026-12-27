# YouTube Subscription Channel Checker

**Script:** `YouTube-Subscribed-Channel-Tracker.js`  
**Platform:** YouTube

## Problem addressed

It can be difficult to visually distinguish subscribed channels from other channel links in feeds and search results.

## What it changes on the platform

Stores subscribed channels around channel IDs and highlights matching channel links in green across YouTube.

## How it works

Keeps subscription records in userscript storage and matches channel links using identity and name information. It includes Gist synchronization support and dynamic-page observation.

## How to use

Enable the script on YouTube. Use its Tampermonkey menu commands for initial record creation or synchronization; matching channel links are highlighted automatically.

## Scope and limitations

Gist access and userscript API permissions may be required. Channel IDs take priority; YouTube DOM changes can affect matching.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `YouTube-Subscribed-Channel-Tracker.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./YouTube-Subscribed-Channel-Tracker.js)
