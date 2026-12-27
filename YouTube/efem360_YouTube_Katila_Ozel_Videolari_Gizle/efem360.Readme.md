# Hide YouTube Members-Only Videos

**Script:** `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js`  
**Platform:** YouTube

## Problem addressed

Members-only videos may continue to appear in home and recommendation cards even when the viewer cannot access them.

## What it changes on the platform

Hides video cards carrying a Members only badge in desktop and mobile YouTube interfaces.

## How it works

Checks badge text and aria-label values on video cards, hides matching cards and rescans new cards when the DOM changes.

## How to use

Open the YouTube home page or recommendations. Recognized Members-only cards are hidden automatically.

## Scope and limitations

Detection depends on the badge text/label provided by YouTube. Content without a recognizable badge is not filtered.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Katila-Ozel-Videolari-Gizle.js)
