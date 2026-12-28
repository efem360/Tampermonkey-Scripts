# Changelog

## [2.4.0-preview] - 2026-12-03

### Added
- Added a separate preview userscript based on the 2.3.3 source; the stable userscript was not replaced.
- Reworked the main panel into a responsive module grid with two columns where space permits, module search, active-only filtering, module counts and per-module info/settings controls.
- Kept existing module identifiers and stored setting keys in the preview edit.

### Verification and limitations
- GitHub Actions run #24 passed `node --check` for project JavaScript files (run ID 47111486436).
- Chromium fixture checks covered the panel grid at 1024 px and 360 px, module search, filters and controls. Live YouTube testing is pending.
- This is a development preview, not a stable release. Module teardown, async error boundaries, Trusted Types, host behavior and mobile layout still require review.

All notable released changes are recorded here. Planned work is tracked in ROADMAP.md. Keep this file synchronized with CHANGELOG.TR.MD.

## [2.3.3] - 2026-12-03

### Fixed
- Escaped the Blacklist panel's remembered search text before inserting it into an HTML attribute, preventing markup/attribute injection when the panel is reopened.

### Verification
- GitHub Actions run #10 passed node --check for all JavaScript files in the project (run ID 47000458063).
- No live Chrome + Tampermonkey end-to-end test was performed.
- A pass-through default Trusted Types policy remains a design risk for further review; see Sorunlar.EN.txt.

## [2.3.2] - 2026-12-03

### Fixed
- Replaced the Blacklist module panel's separate document.onmousemove/document.onmouseup drag handlers with Pointer Events managed by an AbortController.
- Blacklist drag listeners are removed when the panel closes, is recreated, or the module is stopped.
- The active userscript no longer assigns to document.onmousemove or document.onmouseup.

### Verification
- GitHub Actions run #8 passed node --check for every JavaScript file in the project (run ID 47000099457).
- No live Chrome + Tampermonkey end-to-end test was performed.

## [2.3.1] - 2026-12-03

### Added
- Added Rainbow Theme and Animations as the 19th module (the 13th bundled module).

### Changed
- Centralized the visible release version as 2.3.1.
- Replaced panel dragging based on document.onmousemove and document.onmouseup with Pointer Events managed by an AbortController.
- Added reduced-motion handling to Rainbow Theme and restored browser/user focus-outline behavior with outline: revert.
- Added explicit bundled-module startup state and optional cleanup callback handling.

### Fixed
- Panel drag listeners are removed when the panel closes and no longer overwrite page-level mouse handlers.
- A cleanup exception no longer prevents the module instance and style registry entries from being cleared.
- Notifications can attach before document.body exists by using the document element as a fallback.

### Known limitations
- Bundled modules do not all return an in-place cleanup callback. Their state toggle currently reloads the page to tear down the old page context.
- GitHub Actions run #6 passed node --check for all project JavaScript files (run ID 46999841926). No live Chrome + Tampermonkey end-to-end test was performed; syntax validation is not runtime validation.
- Smart Automatic Like and User Blocker overlap with built-in modules; Tabbed View duplicates the Age Restriction Bypass body; Age Restriction Bypass uses third-party proxies.

## [2.3.0] - 2026-12-03

### Added
- Central Master Hub release with 18 modules: six built-in modules and 12 bundled source modules.

### Changed
- Corrected metadata URLs in the six recently added standalone source scripts.

### Known limitations
- The six later standalone scripts were not all integrated.
- The Tabbed View source duplicates the Age Restriction Bypass JavaScript body.
- Static syntax checks were performed; live YouTube/Tampermonkey end-to-end tests were not performed.

## [2.2.0] - Preserved backup
- Preserved as an immutable snapshot in Backup/Master-Hub-2.2.0-backup.user.js.

## Release recording rules
- Add a section for every published version.
- Separate Added, Changed, Fixed, Removed and Known limitations.
- Describe user-visible behavior and migration impact.
- Do not list planned or unverified work as completed.
- Record the exact static/CI checks performed and explicitly state when browser tests were not performed.


## [2.4.0-preview] First user test feedback — 2026-12-03

### Reported
- During the first Chrome + Tampermonkey use, the user reported that the members-only video feature did not work (GitHub Issue #2). Root cause is not yet confirmed.
- The 320 px panel was still considered too tall and vertical; a redesign for denser information layout was opened (GitHub Issue #3).

### Test boundary
- The user opened the panel with Ctrl+Alt+Y and tried some features. This is first live user feedback, not a claim that every module has been tested.
