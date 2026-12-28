# YouTube Comment Column and Cleanup Layout

**Script:** `efem360-YouTube-Comment-Column-and-Layout-Cleanup.js`  
**Platform:** YouTube

## Problem addressed

Comments separated from the video and recommendation column are harder to follow while watching.

## What it changes on the platform

Moves comments between the video and recommendation column and hides promotional, card-tip and community-post elements.

## How it works

Changes the watch-page DOM/CSS layout, repositions the comments container and hides targeted interface elements.

## How to use

Open a YouTube video page. The layout and cleanup are applied automatically; no panel or shortcut is provided.

## Scope and limitations

Depends on the desktop watch-page DOM. The same layout may not appear on mobile or after YouTube changes its interface.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
