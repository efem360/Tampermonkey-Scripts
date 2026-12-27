# Sources — efem360 YouTube Control Panel

This directory is the central archive for standalone YouTube Tampermonkey userscript sources.

> **Canonical source location:** Updates and additions for standalone YouTube userscripts must be made in this directory in the `efem360/Tampermonkey-Scripts` repository. The `sources/` directory in `YouTube-Master-Hub` is the upstream/source archive, not the canonical distribution and reference location for this project.

## Inventory

- **30 primary JavaScript source files** are stored in this directory.
- **8 raw incoming sources** are preserved under [incoming/](./incoming/). They are intake/review material, not verified release-ready or recommended installation scripts.
- **Extension runtime files are excluded:** WebExtension modules, background/content code, shared helpers, vendor files and build dependencies under `YouTube-Master-Hub/src/` are not standalone userscripts and are not copied here.

## Source and update policy

1. Add or update standalone YouTube userscripts in this directory first.
2. Keep primary userscript sources in this directory's root.
3. Keep unclassified or raw intake files under `incoming/`.
4. Do not copy WebExtension runtime modules here or load them from this archive at runtime.
5. Where present, `@homepageURL`, `@supportURL`, `@updateURL` and `@downloadURL` metadata should point to the actual file location in this repository. Recheck these fields after renaming or moving a file.
6. Presence in this archive does not imply live YouTube testing, current compatibility or integration into the extension.

## Incoming sources

The `incoming/` directory preserves the eight JavaScript inputs from upstream `YouTube-Master-Hub/sources/incoming/`. They may overlap with primary sources by name or functionality. They remain separate for provenance and comparison; they do not overwrite primary source files.

## Provenance, licensing and security

Do not assume every file in this archive has the same author or redistribution license. Some files may originate from or adapt third-party projects; the upstream provenance or permission for some files still requires verification. A userscript's `@author` or `@license` header alone is not proof of permission.

- [Upstream source catalog](https://github.com/efem360/YouTube-Master-Hub/blob/main/sources/SOURCE-CATALOG.tr.md)
- [Additional source inputs](https://github.com/efem360/YouTube-Master-Hub/blob/main/sources/ADDITIONAL-SOURCES.tr.md)
- [Unresolved source provenance](https://github.com/efem360/YouTube-Master-Hub/blob/main/docs/UNRESOLVED-SOURCES.tr.md)
- [Third-party notices](https://github.com/efem360/YouTube-Master-Hub/blob/main/THIRD-PARTY-NOTICES.md)

Before installation, inspect the source and its `@grant`, `@connect`, `@require`, `@match` and other metadata permissions. External `@require` URLs and proxy/API endpoints are part of the trust boundary.

## Installation

1. Open the standalone JS file you want to install.
2. Switch to GitHub's **Raw** view.
3. Review the metadata and permissions in Tampermonkey's installation page.
4. Install only if you trust the source and requested permissions.

## Project links

- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [YouTube Control Panel directory](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel)
- [Master Hub upstream source archive](https://github.com/efem360/YouTube-Master-Hub/tree/main/sources)
- [Issue reporting](https://github.com/efem360/Tampermonkey-Scripts/issues)

## License

The repository's root license applies only to original code whose rights are held by the project owner. Third-party sources remain subject to their own copyright, license and notice requirements. Archiving a file here does not establish ownership or grant redistribution permission for third-party material.
