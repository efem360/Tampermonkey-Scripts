# Master Hub 2.3.3 Main Userscript

**Script:** `Master-Hub.user.js`  
**Platform:** YouTube, YouTube Music and Studio

## Problem addressed

YouTube features need to be managed from one panel instead of scattered scripts.

## What it changes on the platform

Provides the central panel and integrated module package from version 2.3.3, using an 18-module management approach.

## How it works

Stores module states in userscript storage. Modules run according to their own matching rules and permissions; YouTube SPA navigation is observed.

## How to use

Install it in Tampermonkey, reload YouTube and enable/configure modules from the panel. Avoid enabling separate scripts that perform the same functions.

## Scope and limitations

Version 2.3.3 contains multiple userscript blocks and requires a userscript manager that supports multi-block files.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub.user.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Master-Hub.user.js)
