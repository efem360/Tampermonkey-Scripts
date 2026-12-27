# YouTube Subscribed Channel Highlighter

**Script:** `efem360-YouTube-Subscribed-Channel-Highlighter.js`  
**Platform:** YouTube

## Problem addressed

It can be difficult to recognize subscribed channels immediately in feeds and search results.

## What it changes on the platform

Tracks subscribed channels by channel ID, username and channel name, then highlights matching links in green.

## How it works

Stores subscription records in userscript storage, supports Gist synchronization and scans channel links in YouTube's DOM.

## How to use

Synchronize subscription records from the script's Tampermonkey menu. Matching channel links are highlighted automatically.

## Scope and limitations

Gist access and userscript permissions may be required. Channel ID is preferred; highlighting is not possible when the page exposes no channel data.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Subscribed-Channel-Highlighter.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
