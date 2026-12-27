# Limit YouTube Recommendations to Subscribed Channels

**Script:** `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js`  
**Platform:** YouTube

## Problem addressed

Manually filtering videos from channels you do not subscribe to can be tedious on the home page and recommendation feeds.

## What it changes on the platform

Restricts YouTube feeds to subscribed channels and provides subscription synchronization plus a subscribed-only mode.

## How it works

Stores channel records in userscript storage, compares channel information on video cards against those records and processes newly inserted cards with a MutationObserver.

## How to use

Use the script's added controls on YouTube to synchronize subscriptions, then enable subscribed-only mode. Turn the mode off to restore the normal feed.

## Scope and limitations

Initial synchronization requires access to your account's subscriptions. Cards without recognizable channel data or using changed YouTube markup may not be classified.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)
