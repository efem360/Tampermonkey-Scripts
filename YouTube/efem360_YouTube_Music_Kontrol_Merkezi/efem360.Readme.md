# YouTube Music Control Center

**Script:** `efem360-YouTube-Music-Kontrol-Merkezi.js`  
**Platform:** YouTube Music

## Problem addressed

YouTube Music lacks a single customization area for audio, themes, repeat and playback behavior.

## What it changes on the platform

Uses a floating panel to manage themes, anti-auto-pause, ad skipping, a five-band EQ, single-track repeat and Opus/IndexedDB caching.

## How it works

Stores preferences in localStorage and local audio chunks in IndexedDB. Observes and modifies the YouTube Music player and interface.

## How to use

Open the floating panel on music.youtube.com and configure themes, EQ, repeat, cache and playback options.

## Scope and limitations

The cache uses local disk space. Changes to audio streaming/player internals can affect EQ, Opus caching, ad skipping and pause prevention.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Music-Kontrol-Merkezi.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Music-Kontrol-Merkezi.js)
