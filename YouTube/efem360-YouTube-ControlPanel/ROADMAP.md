# Development Roadmap

## 2.4.0 preview status
- [x] Create a separate preview userscript from the 2.3.3 baseline; leave the stable userscript unchanged.
- [x] Add compact panel layout, module search, active-only filter, module counts and info/settings controls.
- [x] Preserve module identifiers and stored setting keys in the preview edit.
- [x] GitHub Actions run #24 passed JavaScript syntax validation (run ID 47111486436).
- [ ] Validate panel behavior on desktop and mobile YouTube layouts.
- [ ] Review host filtering and module availability on YouTube, YouTube Music and Studio.

This file tracks future work and current priorities. It is not proof that an item is complete. Keep it synchronized with ROADMAP.TR.MD.

## Stable release: 2.3.3 · Development preview: 2.4.0

### 2.3.3 verification
- [x] Escape remembered Blacklist search text before inserting it into an HTML attribute.
- [x] GitHub Actions run #10 passed syntax validation for all project JavaScript files (run ID 47000458063).

### 2.3.2 verification
- [x] GitHub Actions run #8 passed node --check for all project JavaScript files (run ID 47000099457).

### Completed in 2.3.2
- [x] Replace the Blacklist panel's global document mouse-handler assignments with scoped Pointer Events.
- [x] Remove Blacklist panel drag listeners on close, recreate and module cleanup.

### Completed in 2.3.1
- [x] Add Rainbow Theme as a separate panel module.
- [x] Respect reduced-motion preferences and preserve focus outlines in the Rainbow Theme CSS.
- [x] Replace global document mouse-handler assignments in panel dragging with scoped Pointer Events.
- [x] Make built-in module cleanup exception-safe.
- [x] Track bundled-module startup state and optional cleanup callbacks.
- [x] Move versioned 2.2.0 and 2.3.0 snapshots into Backup.

### Priority 0 — Runtime reliability
- [ ] Add explicit cleanup functions to every bundled module; do not rely solely on page reload for module shutdown.
- [ ] Audit asynchronous startup and cancellation paths in every bundled source module.
- [ ] Verify that all observers, intervals, timeouts, event listeners, injected styles and UI nodes are released.
- [ ] Add module-specific failure reporting and state recovery.
- [ ] Review the pass-through default Trusted Types policy and replace it with a scoped approach without breaking YouTube compatibility.

### Priority 1 — Consolidation and compatibility
- [x] Integrate Rainbow Theme without its original global focus-outline suppression.
- [ ] Consolidate Smart Automatic Like improvements into the existing Automatic Like module only after comparing settings and behavior.
- [ ] Review User Blocker features against Blacklist without importing its external GM4 polyfill dependency.
- [ ] Recreate Tabbed View from a valid source; its current source body duplicates Age Restriction Bypass.
- [ ] Reassess Comment Column styling against Move Comments to Side to avoid duplicate CSS.
- [ ] Re-audit all standalone source metadata and network permissions.
- [ ] Check YouTube, YouTube Music and Studio host-specific behavior after YouTube UI changes.

### Priority 2 — Verification

- [x] Run the 2.3.1 repository syntax workflow: GitHub Actions run #6 passed for all project JavaScript files (run ID 46999841926).
- [ ] Run the repository JavaScript syntax workflow after every code update.
- [ ] Perform real Chrome + Tampermonkey tests for each module.
- [ ] Test enable, disable, re-enable, page reload, SPA navigation and cleanup for every module.
- [ ] Test supported hosts and document unsupported hosts.
- [ ] Record only tests actually performed in the project README files.

### Release policy
- Archive the exact previous release in Backup before replacing the active userscript.
- Verify backup identity with a cryptographic hash.
- Update version metadata, UI version, changelog and both README language versions together.
- Keep backups immutable and retain all released versions.


## First 2.4.0 user test — 2026-12-03
- [ ] Investigate and fix the user-reported failure in the members-only video hiding module (GitHub Issue #2).
- [ ] Redesign the main panel into a shorter, denser layout instead of a tall vertical list (GitHub Issue #3).
- [ ] Verify search, active-only filtering, module state and preservation of stored setting keys in the redesigned panel.
- [ ] Continue user validation in this order: panel open/close; search/filter; module toggles; each module's primary behavior; reload and SPA navigation; narrow viewport; supported YouTube hosts.
