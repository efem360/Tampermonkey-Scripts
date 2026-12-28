# Backup Directory

## Purpose
This directory stores immutable, versioned snapshots of released Master Hub userscripts. Backups are recovery artifacts, not installation targets.

## Current snapshots

| Version | File | Git blob SHA |
|---|---|---|
| 2.2.0 | [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user/Master-Hub-2.2.0-backup.user.js) | 6e287c75acaac2904272ea3c4b4e535102a5f624 |
| 2.3.2 | [Master-Hub-2.3.2-backup.user.js](./Master-Hub-2.3.2-backup.user/Master-Hub-2.3.2-backup.user.js) | 2e7d7df2156b69da0a8eae7ed3e53281e52a0a6e |
| 2.3.1 | [Master-Hub-2.3.1-backup.user.js](./Master-Hub-2.3.1-backup.user/Master-Hub-2.3.1-backup.user.js) | 6fcbb44b83c5a09c75d9d3f81dbef5aa2117ed59 |
| 2.3.0 | [Master-Hub-2.3.0-backup.user.js](./Master-Hub-2.3.0-backup.user/Master-Hub-2.3.0-backup.user.js) | 886ace75aea4138a19769c23bb89ff76417f86df |

The active release is [2.3.3](../releases/Master-Hub-2.3.3/efem360.readme.md). The table records the current Git blob IDs of the archived files. Their path metadata reflects the current repository layout.

## Mandatory procedure for every future release

1. Fetch the exact currently released Master-Hub.user.js from the default branch.
2. Create a copy in this directory named Master-Hub-<version>-backup.user.js, using the version being archived.
3. Fetch the new backup and compare its Git blob SHA with the source file. Also calculate SHA-256 when a local copy is available.
4. Only after verification, update the active userscript, version metadata, panel version, changelog and both README language versions.
5. Keep all older snapshots. Never overwrite or edit a backup in place.
6. Record the archived version, date, source commit and hash in this guide or the project issue log.

## Restore procedure

Select the required version, verify its hash, inspect its metadata and install it manually through Tampermonkey. Do not replace the active script until the selected snapshot has been verified.


## License scope and source rights

Original code for which Kemal Kalender (efem360) holds the rights is licensed under [GPL-3.0-only](../LICENSE). Third-party sources retain their respective licenses and copyright notices. Previously granted MIT rights for archived versions are not revoked. See the [YouTube source provenance audit](https://github.com/efem360/YouTube-Master-Hub/blob/main/docs/LICENSING.md).
