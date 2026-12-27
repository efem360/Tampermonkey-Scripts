# Show YouTube Commenter Channel Names

**Script:** `efem360-YouTube-Yorumcu-Isimlerini-Goster.js`  
**Platform:** YouTube, YouTube Music, YouTube Studio and live chat

## Problem addressed

Seeing @handles instead of channel names in comments and live chat can make authors harder to recognize.

## What it changes on the platform

Displays channel names instead of @handles in supported areas of YouTube, YouTube Music, YouTube Studio and live chat.

## How it works

Matches user labels in comment/chat elements with available channel-name data and updates newly inserted comments with a MutationObserver.

## How to use

Open a supported YouTube, Music or Studio page. Comment and chat entries are converted automatically when channel-name data is available.

## Scope and limitations

Channel-name data must be present in the page. Embed and some identity pages are excluded; YouTube DOM changes can affect matching.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Yorumcu-Isimlerini-Goster.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Yorumcu-Isimlerini-Goster.js)
