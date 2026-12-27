# YouTube Country Selector

**Script:** `efem360-YouTube-Country-Selector.js`  
**Platform:** YouTube

## Problem addressed

Changing regional content and trend preferences requires finding the relevant country setting.

## What it changes on the platform

Applies a country/region preference by changing the `gl` parameter in the YouTube URL.

## How it works

Writes the selected region code to the `gl` URL parameter; YouTube's own systems determine regional content.

## How to use

Use the country selector control on YouTube. The selected region is applied through `gl`.

## Scope and limitations

This does not change interface language; `hl` controls language. Regional results can also depend on account and location signals.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Country-Selector.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Country-Selector.js)
