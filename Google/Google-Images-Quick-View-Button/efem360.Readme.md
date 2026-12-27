# Google Images Quick Viewer

**Script:** `Google-Images-Quick-View-Button.js`  
**Platform:** Google / Gmail

## Problem addressed

Opening the original image from search results can require navigating several controls on each result card.

## What it changes on the platform

Adds quick-view controls to Google Images results to make opening the selected image's original URL easier.

## How it works

Scans result cards, creates a button for the image link and watches for newly inserted cards. The source also registers a keyboard handler for F1.

## How to use

Run a Google Images search and use the quick-view control added to a result card. F1 is also handled by the script's keyboard listener.

## Scope and limitations

Depends on Google's result-card DOM and image links. Google interface changes can affect button placement or target URL detection.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Google-Images-Quick-View-Button.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Google-Images-Quick-View-Button.js)
