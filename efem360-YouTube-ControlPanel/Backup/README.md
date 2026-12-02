# Backup Directory

## Purpose
This directory is reserved for immutable, versioned snapshots of released Master Hub userscripts. A backup is a recovery artifact, not the active installation target.

## Current protected backup
The currently documented protected backup is stored at the project root:
[`Master-Hub-2.2.0-backup.user.js`](../Master-Hub-2.2.0-backup.user.js).

It must remain byte-for-byte unchanged. It has not been moved or duplicated into this directory.

## Backup procedure
For each future release that requires a rollback point:
1. Copy the exact released userscript into this directory.
2. Use a version-explicit filename, for example `Master-Hub-2.3.0-backup.user.js`.
3. Verify the copy against the released file using a cryptographic hash (SHA-256).
4. Record the source version, date, commit and hash in a backup manifest.
5. Never edit a backup in place; create a new snapshot for a new release.

## Restore procedure
Choose the intended snapshot, verify its hash, inspect its metadata and install it manually through Tampermonkey. Do not overwrite the active script until the selected backup has been verified.

## English / Turkish
This file is the directory's English guide. The project root README.TR.MD is the Turkish project overview. A dedicated Turkish backup guide may be added alongside this file if backup operations become more complex.
