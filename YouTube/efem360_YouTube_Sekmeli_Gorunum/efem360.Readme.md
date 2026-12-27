# YouTube Tabbed View (Standalone)

**Script:** `efem360-YouTube-Sekmeli-Gorunum.js`  
**Platform:** YouTube

## Problem addressed

Displaying the description, comments and recommendations at once reduces the available video area.

## What it changes on the platform

Presents the description, comments and recommendations as tabs in a right-side panel and remembers the selected tab.

## How it works

Reorganizes existing YouTube page components into a tabbed panel. Stores the active tab in userscript storage, falling back to localStorage.

## How to use

Choose Description, Comments or Recommendations in the right-side panel on a video page. The last selection is restored on the next visit.

## Scope and limitations

Standalone build with no external resource requirement. Changes to YouTube page components can affect panel placement.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Sekmeli-Gorunum.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Sekmeli-Gorunum.js)
