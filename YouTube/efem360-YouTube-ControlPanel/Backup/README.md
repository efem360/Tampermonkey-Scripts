# Backup Directory

## Purpose
This directory stores immutable, versioned snapshots of released Master Hub userscripts. Backups are recovery artifacts, not installation targets.

## Current snapshots

| Version | File | Git blob SHA |
|---|---|---|
| 2.2.0 | [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user/Master-Hub-2.2.0-backup.user.js) | 4a6d8e45a93331bba2c4017a9979885bac876910 |
| 2.3.2 | [Master-Hub-2.3.2-backup.user.js](./Master-Hub-2.3.2-backup.user/Master-Hub-2.3.2-backup.user.js) | ffc31d1c03b8be62ec99e2f5486085493b3278e1 |
| 2.3.1 | [Master-Hub-2.3.1-backup.user.js](./Master-Hub-2.3.1-backup.user/Master-Hub-2.3.1-backup.user.js) | da8b238da9add49059750ae5cf057e4a29d1db9e |
| 2.3.0 | [Master-Hub-2.3.0-backup.user.js](./Master-Hub-2.3.0-backup.user/Master-Hub-2.3.0-backup.user.js) | b86626519af7e0f12d80a5f62be02c06b3aca781 |

The active release is 2.3.3 in the project root as Master-Hub.user.js. The 2.2.0 snapshot was moved from the project root into this directory without changing its Git blob SHA. The 2.3.0, 2.3.1 and 2.3.2 snapshots were each copied here before the next release replaced the active file. Every copy was fetched again and its Git blob SHA matched the former active file.

## Mandatory procedure for every future release

1. Fetch the exact currently released Master-Hub.user.js from the default branch.
2. Create a copy in this directory named Master-Hub-<version>-backup.user.js, using the version being archived.
3. Fetch the new backup and compare its Git blob SHA with the source file. Also calculate SHA-256 when a local copy is available.
4. Only after verification, update the active userscript, version metadata, panel version, changelog and both README language versions.
5. Keep all older snapshots. Never overwrite or edit a backup in place.
6. Record the archived version, date, source commit and hash in this guide or the project issue log.

## Restore procedure

Select the required version, verify its hash, inspect its metadata and install it manually through Tampermonkey. Do not replace the active script until the selected snapshot has been verified.

## Language pair

This is the English backup guide. Its Turkish counterpart is README.TR.MD. Both files must be updated together whenever the backup inventory or procedure changes.


## License scope and source rights

Original code for which Kemal Kalender (efem360) holds the rights is licensed under [GPL-3.0-only](../LICENSE). Third-party sources retain their respective licenses and copyright notices. Previously granted MIT rights for archived versions are not revoked. See the [YouTube source provenance audit](https://github.com/efem360/YouTube-Master-Hub/blob/main/docs/LICENSING.md).
