# Test Plan

## 1. Objective
Verify that Master Hub modules work on their intended YouTube surfaces, survive supported navigation and reliably stop when disabled.

## 2. Test environment
Record before testing:
- Operating system and version.
- Browser name and exact version.
- Tampermonkey version.
- Master Hub version and script hash/commit.
- YouTube host: youtube.com, www.youtube.com, m.youtube.com, music.youtube.com or studio.youtube.com.
- Account state relevant to the feature (for example, signed in, subscribed channels, membership access); do not record credentials or private identifiers.
- Other extensions/userscripts that may affect the result.

Use a dedicated browser profile where practical. Keep the protected backup unchanged.

## 3. Test lifecycle for every module
For each module, execute and record:
1. Initial state: disabled on page load.
2. Enable: feature activates once and produces its expected UI/behavior.
3. Disable: feature stops; owned UI/styles are removed or restored.
4. Re-enable: feature activates once without duplicates.
5. Repeat enable/disable at least three times.
6. Reload: persisted state and initialization are correct.
7. SPA navigation: navigate between home, watch, channel and Shorts surfaces as applicable.
8. Return navigation: revisit the original page/video and check for stale state.
9. Error path: where safely reproducible, simulate missing DOM/dependency/network response and verify graceful recovery.
10. Resource cleanup: inspect owned event listeners where instrumentable, MutationObservers, intervals/timeouts, fetch/history hooks, styles and injected nodes.

## 4. Cross-module tests
- Enable all compatible modules together and inspect conflicts.
- Verify overlapping features do not run duplicate engines.
- Verify host guards prevent modules from running on unsupported hosts.
- Verify storage keys do not collide and settings remain isolated.
- Verify one module's cleanup does not remove another module's resources.
- Test YouTube Music modules separately on music.youtube.com.
- Test commenter-name behavior on each declared supported host.
- Test browser refresh and Tampermonkey disable/re-enable.

## 5. Suggested automation
Use Playwright or another browser automation framework for repeatable navigation, screenshots, console/page errors and DOM assertions. The browser must have Tampermonkey installed and the target userscript enabled. Authentication-dependent tests require a user-provided test profile; never store cookies or tokens in the repository or CI.

Automation complements, but does not replace, manual verification of account-dependent UI and YouTube behavior.

## 6. Pass criteria
A module passes only when:
- Its documented feature works on its supported host.
- Enable and re-enable do not create duplicate behavior/resources.
- Disable removes or reverses all resources owned by that module.
- Reload and supported SPA navigation behave as documented.
- No unexplained uncaught errors occur.
- Test environment and evidence are recorded.

## 7. Release gate
Do not call a release browser-verified until all release-critical modules pass their required scenarios. List every skipped, blocked or failed case. Syntax-only validation must be labelled static validation, not end-to-end testing.

## 8. Safety and privacy
Use test accounts and non-sensitive pages where possible. Do not commit browser profiles, cookies, access tokens, private messages, account identifiers or unredacted screenshots.
