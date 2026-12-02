# Changelog

All notable project changes are documented here. This file records released changes, not planned work. Dates use ISO 8601 (YYYY-MM-DD). Keep this file synchronized with [CHANGELOG.TR.MD](./CHANGELOG.TR.MD).

## [2.3.0] - 2026-12-03

### Added
- Central Master Hub release containing 18 modules: six built-in modules and 12 bundled source modules.
- English and Turkish project documentation and a source inventory.

### Changed
- Corrected metadata URLs in the six recently added standalone source scripts.

### Known limitations
- Bundled module teardown is not reliable because cleanup callbacks are not consistently registered.
- Six later source scripts are not integrated into this release.
- The Tabbed View source file duplicates the Age Restriction Bypass JavaScript body.
- Static syntax checks were performed; live YouTube/Tampermonkey end-to-end tests were not performed.

## [2.2.0] - Preserved backup
- Preserved as `Master-Hub-2.2.0-backup.user.js`.
- This is a backup reference, not a claim that 2.2.0 is the current release.

## Entry rules
- Add a new section for every published version.
- Separate Added, Changed, Fixed, Removed, Security and Known limitations.
- Describe user-visible behavior and migration impact.
- Do not list planned or unverified work as completed.
- Link relevant issues and test reports when available.
