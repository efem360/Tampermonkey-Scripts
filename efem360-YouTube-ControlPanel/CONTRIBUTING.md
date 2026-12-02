# Contributing Guide

This guide defines how to propose, review and submit changes to efem360 YouTube Control Panel. Read it before editing the Master Hub or source scripts.

## Before changing code
1. Read the root README, the source inventory in Kaynaklar and the relevant architecture/module documentation in Docs.
2. Read Sorunlar.txt and the current roadmap to avoid duplicating known work.
3. Identify the exact script, module, host and user-visible behavior affected.
4. Inspect the current implementation before editing; preserve existing behavior unless the change explicitly requires otherwise.
5. Do not modify the protected `Master-Hub-2.2.0-backup.user.js`.

## Code and userscript metadata
- Preserve the userscript metadata header and keep @match, @exclude, @run-at, @grant, @connect, @require, @updateURL and @downloadURL accurate.
- Request the minimum permissions and network hosts required.
- Explain every external dependency and network destination.
- Avoid global namespace collisions; use project-specific prefixes and unique storage keys.
- Make initialization idempotent.
- Every module must provide deterministic cleanup for listeners, observers, timers, styles, DOM nodes and hooks.
- Handle YouTube SPA navigation and changing DOM structures without unbounded polling or repeated scans.
- Do not silently swallow errors that are needed for diagnosis.

## Testing requirements
- Run JavaScript syntax checks for every changed script.
- Test the affected module in a real browser with Tampermonkey where possible.
- Test enable, disable, re-enable, reload, SPA navigation and cleanup.
- Record tests that could not be performed as Not tested; never imply static checks are end-to-end tests.
- Add or update test cases and the issue log when behavior changes or a defect is found.

## Documentation and pull requests
- Update English and Turkish documentation together.
- Add user-visible changes to both changelog files.
- Update roadmap status only when supported by actual progress.
- Describe the reason, implementation, risk, permissions/network impact and test evidence in the pull request.
- Keep changes focused and avoid unrelated refactoring.

## Third-party code
Preserve required copyright and license notices. Identify the upstream source and license before redistributing or modifying third-party scripts. Do not assume the repository's GPL-3.0 license overrides a third-party component's original terms.
