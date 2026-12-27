# YouTube AI Content Filter

**Script:** `efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js`  
**Platform:** YouTube

## Problem addressed

It can be difficult to identify or filter videos labeled as made with AI in the feed.

## What it changes on the platform

Filters video and Shorts cards by the Made with AI label: hide them, dim them or show only labeled content.

## How it works

Scans card label areas and applies hiding or CSS styling according to the selected mode. Stores the mode in userscript storage.

## How to use

Choose a filtering mode from the Tampermonkey menu: hide, dim or show only labeled content.

## Scope and limitations

Detection depends on YouTube exposing the label in the page. Unlabeled AI content is not detected; YouTube controls label accuracy.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js)
