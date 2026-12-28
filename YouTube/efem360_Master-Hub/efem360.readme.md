# Master Hub 2.2.0 Standalone Copy

**Script:** `efem360-Master-Hub.js`  
**Platform:** YouTube, YouTube Music and Studio

## Problem addressed

YouTube helper modules need to be managed from one panel while keeping the 2.2.0 release available separately.

## What it changes on the platform

A standalone copy of YouTube Master Hub 2.2.0, including its central panel and integrated features.

## How it works

Stores module states in userscript storage, observes dynamic YouTube elements and SPA navigation, and connects to Return YouTube Dislike for dislike data.

## How to use

Install it in Tampermonkey and reload YouTube. Enable or disable modules from the panel and adjust their settings where available.

## Scope and limitations

This is the older 2.2.0 release. Running it alongside newer Master Hub builds can cause conflicts in shared UI and storage keys.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-Master-Hub.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-Master-Hub.js)
