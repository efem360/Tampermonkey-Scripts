# YouTube Master Hub 2.2.0

**Script:** `Master-Hub.js`  
**Platform:** YouTube, YouTube Music and Studio

## Problem addressed

Managing YouTube helper features separately requires installing and configuring multiple scripts.

## What it changes on the platform

Provides a central module panel and several built-in YouTube helpers; module states are stored by the userscript manager.

## How it works

The panel enables or disables modules. The script observes YouTube's SPA navigation and dynamic DOM; it connects to Return YouTube Dislike for dislike data.

## How to use

Install it in Tampermonkey and reload YouTube. Open the panel, enable the required module and adjust its settings when available.

## Scope and limitations

This is version 2.2.0. YouTube DOM changes and the Return YouTube Dislike service can affect features; do not run it alongside a newer Master Hub version.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Master-Hub.js)
