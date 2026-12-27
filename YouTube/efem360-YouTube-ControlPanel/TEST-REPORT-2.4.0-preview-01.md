# 2.4.0 Preview — User Test Report 01

Date: 2026-12-03
Build: `Master-Hub-2.4.0-preview.user.js`
Test method: User-operated Chrome + Tampermonkey session.

## Performed
- Opened the panel using `Ctrl+Alt+Y`.
- Used the panel briefly and tried several features.

## Findings
1. **Members-only video feature:** reported as not working. Related module is `membersOnlyHide` / `runMembersOnlyHide()`. Root cause is not yet confirmed. See [Issue #2](https://github.com/efem360/Tampermonkey-Scripts/issues/2).
2. **Panel layout:** still too tall and vertical for the user's preference despite the 320 px width. Redesign into a shorter, denser layout. See [Issue #3](https://github.com/efem360/Tampermonkey-Scripts/issues/3).

## Not yet tested / not established
- All 19 modules individually.
- Enable/disable/re-enable behavior for every module.
- SPA navigation and page reload behavior for every module.
- YouTube Music and Studio host behavior.
- Narrow/mobile viewport behavior.
- Runtime console errors and cleanup correctness.

## Next user test sequence
1. Panel open/close and shortcut reliability.
2. Search and active-only filter.
3. Enable/disable/re-enable a module; verify the page effect and persisted state.
4. Test each module's primary function (except the already-reported members-only module, pending a fix).
5. Navigate between YouTube pages without a full reload; verify module behavior.
6. Reload and verify persisted module states.
7. Check narrow viewport and panel boundaries.
8. Check supported hosts separately: YouTube desktop/mobile, YouTube Music, Studio.

This report records only what was actually reported/performed. It does not claim full acceptance or root-cause confirmation.
