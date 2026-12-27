# YouTube Picture-in-Picture Control

**Script:** `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js`  
**Platform:** YouTube

## Problem addressed

A user may not want a video element to move into a separate Picture-in-Picture window.

## What it changes on the platform

Prevents YouTube video elements from entering Picture-in-Picture mode.

## How it works

Applies properties/event handling that block PiP behavior on video elements and uses a MutationObserver to process videos inserted later.

## How to use

Open a YouTube video page. PiP entry is blocked automatically; no panel or shortcut is required.

## Scope and limitations

Matches www.youtube.com only. Browser PiP API behavior and YouTube changes can affect the result.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js)
