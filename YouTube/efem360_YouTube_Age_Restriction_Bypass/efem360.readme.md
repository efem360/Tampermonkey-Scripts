# YouTube Age Restriction Bypass

**Script:** `efem360-YouTube-Age-Restriction-Bypass.js`  
**Platform:** YouTube

## Problem addressed

Age-restricted or warning-labeled videos may show additional checks in some playback contexts.

## What it changes on the platform

Attempts an alternative playback flow for age/warning-gated videos on YouTube, YouTube Music and embedded players.

## How it works

Intervenes in video requests and player redirects at page startup and may use an alternative playback URL. Preferences are stored in localStorage.

## How to use

Open a supported video URL. The script automatically tries the alternative playback flow when applicable; no user shortcut is defined.

## Scope and limitations

It cannot guarantee access to every restricted video. Account, region, rights-holder and YouTube controls still apply; consider platform terms and local law.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Age-Restriction-Bypass.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Age-Restriction-Bypass.js)
