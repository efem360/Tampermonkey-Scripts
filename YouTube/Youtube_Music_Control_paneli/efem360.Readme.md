# YouTube Music Control Center 7.0

**Script:** `Youtube-Music-Control-paneli.js`  
**Platform:** YouTube Music

## Problem addressed

YouTube Music offers limited built-in controls for customizing audio, appearance and playback behavior in one place.

## What it changes on the platform

Provides a floating panel with themes, anti-auto-pause, ad skipping, a five-band equalizer, single-track repeat and an IndexedDB-based local audio cache.

## How it works

Stores preferences under `ytm-pro4-*` keys in localStorage and cached audio data in IndexedDB. It modifies the YouTube Music player and dynamic interface elements.

## How to use

Open music.youtube.com and use the floating panel to manage themes, EQ, repeat, cache and playback options.

## Scope and limitations

IndexedDB uses local disk space. Web Audio, audio streaming, ad skipping and anti-pause behavior depend on the browser and YouTube Music's current implementation.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Youtube-Music-Control-paneli.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Youtube-Music-Control-paneli.js)
