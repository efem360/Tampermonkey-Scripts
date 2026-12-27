# YouTube User Blocker

**Script:** `efem360-YouTube-Kullanici-Engelleyici.js`  
**Platform:** YouTube

## Problem addressed

Hiding content from selected channels one item at a time is repetitive.

## What it changes on the platform

Hides videos and comments from blacklisted channels, supports a whitelist and provides a separate Shorts-hiding option.

## How it works

Compares channel/author information with stored lists, hides matching cards and comments and observes dynamic page updates.

## How to use

Add channels or users to the blacklist through the script's menu/interface. Add exceptions to the whitelist and configure Shorts filtering as needed.

## Scope and limitations

Embed and live-chat pages are excluded. Matching requires channel data to be present; YouTube DOM changes can affect filtering.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Kullanici-Engelleyici.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Kullanici-Engelleyici.js)
