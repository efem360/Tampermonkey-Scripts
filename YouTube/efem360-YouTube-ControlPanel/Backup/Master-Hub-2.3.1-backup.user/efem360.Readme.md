# Master Hub 2.3.1 Backup

**Script:** `Master-Hub-2.3.1-backup.user.js`  
**Platform:** YouTube, YouTube Music and Studio

## Problem addressed

The combined module package from version 2.3.1 needs to remain available for comparison with other releases.

## What it changes on the platform

An archived Master Hub 2.3.1 package containing the central panel and YouTube helper modules defined in separate metadata blocks.

## How it works

Multiple userscript blocks define their own `@match` rules and permissions. The panel and modules use userscript storage; some modules also rely on external services.

## How to use

Install it only to restore version 2.3.1 or compare its source. Do not run it alongside the current release.

## Scope and limitations

This is an archive. YouTube DOM/API changes and external dependencies can prevent some legacy features from working.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.3.1-backup.user.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Master-Hub-2.3.1-backup.user.js)
