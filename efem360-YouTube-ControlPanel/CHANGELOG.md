# Changelog

All notable released changes are recorded here. Planned work is tracked in ROADMAP.md. Keep this file synchronized with CHANGELOG.TR.MD.

## [2.3.4] - Unreleased development candidate

### Changed
- The userscript header now reports 19 modules.
- Bundled module shutdown uses an in-place cleanup callback when that module provides one; modules without cleanup retain the page-reload fallback.

### Fixed
- Speed Control now removes its navigation listener, MutationObserver, timers, video rate-change listeners and injected controls when stopped.
- Members-only Hide now disconnects both observers, aborts its event listeners, removes its style and restores hidden cards when stopped.
- Compact View now clears its interval, removes its style and restores modified thumbnail widths when stopped.
- Autoplay Off now applies timeouts to DOM-element waits, treats route-specific preview/Shorts elements as optional, and returns cleanup for its observers, listeners, button and changed playback settings.
- Rainbow Theme now owns and removes its injected style element.
- Late startup rejections from a module instance that has already been removed no longer emit a stale failure notification.
- Bundled modules now have per-module host guards matching their original userscript @match declarations.

### Verification and known limitations
- GitHub Actions run #18 passed `node --check` for all project JavaScript files after the host-guard changes (run ID 47006836569). Run #17 had also passed after the Autoplay Off teardown changes (run ID 47006775912).
- This is an unreleased development candidate; the default branch remains at 2.3.3.
- No live Chrome + Tampermonkey test was performed.
- Cleanup is still missing from other bundled modules. The pass-through Trusted Types default policy remains under review.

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
