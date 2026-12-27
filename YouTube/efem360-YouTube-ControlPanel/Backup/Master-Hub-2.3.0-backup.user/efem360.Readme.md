# Master Hub 2.3.0 Backup

**Script:** `Master-Hub-2.3.0-backup.user.js`  
**Platform:** YouTube, YouTube Music and Studio

## Problem addressed

The combined module package from version 2.3.0 needs to be preserved for comparison or restoration.

## What it changes on the platform

Alongside the central panel, it contains separate userscript blocks for channel highlighting/filtering, live chat, playback speed, Members-only filtering, compact layout, Music and automatic summaries.

## How it works

The file contains multiple userscript metadata blocks; each block has its own matching rules and permissions. Some modules use userscript storage, Gist or Return YouTube Dislike.

## How to use

Install it only to restore or inspect the 2.3.0 package. Do not run it alongside the current Master Hub.

## Scope and limitations

This is an archived bundle. It may conflict with newer versions of the same modules; external services and YouTube interface changes affect behavior.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.3.0-backup.user.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Master-Hub-2.3.0-backup.user.js)
