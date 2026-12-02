# Roadmap

This document describes project direction and work priorities. A roadmap is a planning document, not a promise or evidence that an item is complete. Status must reflect the actual repository state. Keep synchronized with [ROADMAP.TR.MD](./ROADMAP.TR.MD).

## Status vocabulary
- **Not started:** no implementation work has begun.
- **In progress:** implementation is actively being changed.
- **Blocked:** work cannot proceed until a dependency or decision is resolved.
- **Ready for testing:** implementation exists but has not passed the required tests.
- **Verified:** required checks and documented test cases passed.
- **Released:** included in a tagged/published release.

## Priority 0 — Reliability
- [ ] Redesign the module lifecycle so every module has deterministic start/stop behavior.
- [ ] Capture and execute cleanup callbacks for bundled modules.
- [ ] Make startup idempotent and handle partial startup failures.
- [ ] Ensure late asynchronous startup results are cleaned if a module is disabled.
- [ ] Prevent duplicate listeners, observers, timers, styles and injected UI.
- [ ] Preserve the protected 2.2.0 backup unchanged.

## Priority 1 — Integration and compatibility
- [ ] Review all source scripts for permissions, external dependencies, network calls and storage-key collisions.
- [ ] Consolidate Smart Automatic Like with the existing Automatic Like feature.
- [ ] Consolidate User Blocker with the existing Blacklist feature.
- [ ] Repair or replace the Tabbed View source before considering integration.
- [ ] Review the privacy, reliability and necessity of Age Restriction Bypass proxy endpoints.
- [ ] Review the remaining source scripts for feature overlap and host restrictions.

## Priority 2 — User interface and settings
- [ ] Redesign the control panel theme and responsive layout.
- [ ] Standardize module settings, defaults, persistence and reset behavior.
- [ ] Add clear module status, error messages and diagnostic information.
- [ ] Document keyboard shortcuts and host-specific availability.

## Priority 3 — Verification and release
- [ ] Add repeatable static checks and browser automation where feasible.
- [ ] Execute real-browser tests in Chrome with Tampermonkey on YouTube and YouTube Music.
- [ ] Test enable, disable, re-enable, reload, SPA navigation and cleanup for every module.
- [ ] Record environment, steps, expected result, actual result and evidence in Tests/TEST-RESULTS.md.
- [ ] Update version, changelog, documentation and installation URLs together.
- [ ] Publish only after release criteria in Tests/TEST-PLAN.md are satisfied.

## Release gate
A module must not be marked Verified solely because it parses. Verification requires its documented runtime tests, including disable/cleanup behavior. Any skipped test must be explicitly recorded as Not tested.
