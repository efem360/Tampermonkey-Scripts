# Master Hub 2.4.0 Preview

**Script:** `Master-Hub-2.4.0-preview.user.js`  
**Platform:** YouTube, YouTube Music and Studio

## Problem addressed

YouTube and YouTube Music helpers need to be managed from a searchable central panel that takes up less screen space.

## What it changes on the platform

The 2.4.0 preview uses a minimal, searchable central panel to manage the state of multiple built-in modules.

## How it works

Stores module states in userscript storage and matches YouTube, mobile YouTube, YouTube Music and Studio pages. DOM observers refresh the interface during navigation.

## How to use

Install the preview in Tampermonkey, reload a supported YouTube page and search for or enable modules from the panel.

## Scope and limitations

This is a preview build. Do not run it alongside the main Master Hub; shared modules and storage keys can conflict.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.4.0-preview.user.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Master-Hub-2.4.0-preview.user.js)
