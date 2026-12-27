# YouTube Tabbed Watch Layout (Standalone)

**Script:** `efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js`  
**Platform:** YouTube

## Problem addressed

Showing the description, comments and recommendations at once reduces the available video area.

## What it changes on the platform

Presents the description, comments and recommended videos as tabs in a right-side panel and remembers the active tab.

## How it works

Reorganizes existing YouTube page components into a tabbed panel. Stores the active tab in userscript storage, falling back to localStorage.

## How to use

On a video page, select Description, Comments or Recommendations in the right-side panel. The last selected tab is restored on the next visit.

## Scope and limitations

This standalone build does not require an external resource. Changes to YouTube's page/player DOM can affect panel placement.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js)
