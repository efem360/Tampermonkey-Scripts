# efem360 YouTube Control Panel

A Tampermonkey userscript that combines selected YouTube enhancements in one control panel.

## Current release

- **Master Hub:** 2.3.3 (current main release)
- **Next candidate:** 2.3.4 on `dev/master-hub-2.3.4-lifecycle-security` (not released)
- **Modules:** 19 (6 built-in and 13 bundled)
- **Userscript manager:** [Tampermonkey](https://www.tampermonkey.net/)
- **Maintainer:** [Kemal Kalender (@efem360)](https://github.com/efem360)
- **License:** GPL-3.0

**[Install or update Master Hub 2.3.3](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js)**

Open the panel with **Ctrl + Alt + Y**, or use the command registered in the Tampermonkey menu.

## Included modules

| Module | Function |
|---|---|
| Automatic Like | Likes the current video after the configured watch percentage is reached. |
| Blacklist | Filters videos, Shorts and comments from configured channels. |
| Auto-skip Shorts | Advances to the next Short near the end of the current one. |
| Hide Top Bar | Hides the YouTube masthead/header area. |
| Return Dislike Counts | Retrieves dislike information from the Return YouTube Dislike service. |
| Premium Logo | Applies a Premium-style appearance to the YouTube logo; it does not provide Premium access. |
| Move Comments to Side | Moves the comments area to a side column on wide layouts. |
| Rainbow Theme and Animations | Adds animated rainbow color transitions and like/dislike effects; respects reduced-motion preferences. |
| Subscriber Channel Highlighter | Highlights channels identified as subscribed. |
| Subscription Filter | Filters supported feeds and recommendations according to subscription status. |
| Hide Live Chat by Default | Starts live-stream chat in its collapsed/hidden state. |
| Playback Speed Panel | Adds playback speed controls in 0.5x steps up to 5.0x. |
| Hide Members-only Videos | Hides video cards marked as members-only. |
| Compact Watch View | Reduces the size of thumbnails and titles in the watch-page side column. |
| YouTube Music Control Center | Adds YouTube Music controls and related playback, theme, equalizer and cache features. |
| Disable Autoplay | Disables supported autoplay behavior for previews, playlists and Shorts. |
| Automatic Video Summarizer | Opens the YouTube Ask panel and submits a summary prompt. |
| AI Content Filter | Filters content according to its Made with AI label. |
| Show Commenter Names | Attempts to show channel names instead of @handles on supported YouTube surfaces. |

The six built-in modules are Automatic Like, Blacklist, Auto-skip Shorts, Hide Top Bar, Return Dislike Counts and Move Comments to Side. Premium Logo and the other 12 bundled modules run through the bundled-module runner. Rainbow Theme is the 13th bundled module.

## Usage and compatibility

Module states are stored through Tampermonkey storage. Built-in modules start and stop directly. The 2.3.4 development candidate can stop Speed Control, Members-only Hide, Compact View and Rainbow Theme in place after their cleanup callbacks have been registered. For bundled modules without a cleanup callback, changing state still uses a page reload to terminate the old page context. If a module is stopped while its asynchronous startup is still pending, the safe fallback remains a reload.

Rainbow Theme is enabled on www.youtube.com. YouTube Music Control Center is intended for music.youtube.com. The commenter-name module is configured for YouTube, YouTube Music and YouTube Studio. Other modules are subject to their host guards and source-script behavior.

## 2.3.3 changes

- Added Rainbow Theme and Animations as the 19th panel module. Its global focus-outline removal was changed to outline: revert, and a prefers-reduced-motion rule was added.
- Replaced panel dragging based on document.onmousemove and document.onmouseup with scoped Pointer Events listeners managed by an AbortController. Closing the panel removes those listeners and no longer overwrites page-level handlers.
- Made module cleanup exception-safe so a thrown cleanup callback does not leave a stale module instance or style registry entry.
- Added explicit bundled-module startup state and optional late-cleanup handling.
- Made notifications tolerate document-start execution before document.body exists.
- Centralized the visible version string as 2.3.3.
- Escaped the Blacklist panel's saved search text before interpolating it into the search input's HTML value attribute.
- Fixed the Blacklist panel's separate drag handler: it now uses scoped Pointer Events and removes its listeners when the panel closes, is recreated or the module stops.

## 2.3.4 development candidate (not released)

The candidate is isolated on `dev/master-hub-2.3.4-lifecycle-security`; the default branch remains on 2.3.3 until the candidate is reviewed and merged.

- Added in-place teardown for Speed Control: its navigation listener, MutationObserver, timers, video `ratechange` listeners and injected controls are removed.
- Added in-place teardown for Members-only Hide: both observers, navigation/DOMContentLoaded listeners, injected style and hidden-card markers are cleaned up.
- Added in-place teardown for Compact View: its interval and style are removed, and inline thumbnail widths are restored.
- Autoplay Off now bounds its DOM-element waits, treats route-specific preview/Shorts elements as optional and returns cleanup for its observers, listeners, button and changed playback settings.
- Rainbow Theme now owns its style element and returns a cleanup callback.
- Turning off a bundled module uses its cleanup callback when available; otherwise the existing reload fallback is retained.
- Startup errors arriving after a module instance has already been removed are ignored instead of generating a misleading failure notification.
- Added per-module host guards matching the original bundled scripts' @match declarations, preventing modules from starting on unsupported YouTube subdomains.
- Corrected the userscript header description to report 19 modules.

The candidate's GitHub Actions run #17 passed `node --check` for all project JavaScript files after the Autoplay Off teardown changes (run ID 47006775912). Earlier run #12 also passed the initial lifecycle candidate (run ID 47005974564). This is syntax-only validation. No live browser test has been performed. Trusted Types pass-through policy, and cleanup for the other bundled modules, remain open work.

## Permissions and privacy

The userscript requests Tampermonkey APIs for storage, styles, menu commands, notifications, XMLHttpRequest, unsafeWindow, value-change listeners and script metadata. Network permissions in the active header include Return YouTube Dislike, YouTube and GitHub Gist endpoints. Review the permissions shown by Tampermonkey before installation.

The Rainbow Theme module itself adds CSS and does not introduce a new network endpoint. The active source currently creates a pass-through default Trusted Types policy for compatibility. Depending on the Tampermonkey execution world, this may weaken Trusted Types enforcement; a scoped replacement is tracked as an open issue and has not been browser-verified. Some standalone sources in Kaynaklar have additional requirements. The User Blocker source loads an external GM4 polyfill; the Age Restriction Bypass source sends requests through third-party proxy hosts. Neither source is integrated into Master Hub 2.3.1.

## Source scripts and integration decisions

The Kaynaklar directory contains the 2.2.0 source snapshot and 18 standalone feature scripts.

- Rainbow Theme and Animations is integrated in 2.3.1.
- Smart Automatic Like overlaps with the built-in Automatic Like module; a second like engine is not started.
- User Blocker overlaps with the built-in Blacklist module and loads an external GM4 polyfill; it is not integrated as a second blocker.
- Comment Column and Layout Cleanup overlaps with the existing Move Comments to Side styling; it is not added as a duplicate module.
- Tabbed View and Age Restriction Bypass have byte-for-byte identical JavaScript bodies after their metadata headers. The Tabbed View source therefore does not implement its advertised tabbed interface and is not integrated.
- Age Restriction Bypass depends on third-party proxy hosts and is not integrated.

See [Kaynaklar/README.md](./Kaynaklar/README.md) for the complete inventory and source-level notes.

## Verification status

The 2.3.1 source has been updated in the repository. A repository GitHub Actions workflow runs node --check against JavaScript files under this project directory. GitHub Actions run #10 for 2.3.3 completed successfully (run ID 47000458063). It ran node --check against all JavaScript files under this project directory. [View the 2.3.3 workflow run](https://github.com/efem360/Tampermonkey-Scripts/actions/runs/47000458063).

A syntax check is static validation only. It does not prove that YouTube DOM selectors, internal APIs, account-dependent behavior, SPA navigation or module behavior work in a live browser. No live Chrome + Tampermonkey end-to-end test was performed as part of this update.

## Version history and backups

- **2.3.3:** Current release — [Master-Hub.user.js](./Master-Hub.user.js)
- **2.3.2:** [Backup/Master-Hub-2.3.2-backup.user.js](./Backup/Master-Hub-2.3.2-backup.user.js)
- **2.3.1:** [Backup/Master-Hub-2.3.1-backup.user.js](./Backup/Master-Hub-2.3.1-backup.user.js)
- **2.3.0:** [Backup/Master-Hub-2.3.0-backup.user.js](./Backup/Master-Hub-2.3.0-backup.user.js)
- **2.2.0:** [Backup/Master-Hub-2.2.0-backup.user.js](./Backup/Master-Hub-2.2.0-backup.user.js)

Before publishing each future release, copy the exact currently released userscript into Backup, verify the copy by Git blob SHA (and SHA-256 when available), and only then replace the active file. Backups are immutable and must never be edited in place. See [Backup/README.md](./Backup/README.md).

## Project files

- [Changelog](./CHANGELOG.md) — released changes by version.
- [Roadmap](./ROADMAP.md) — planned work and priorities.
- [Source inventory](./Kaynaklar/README.md) — standalone scripts, metadata and integration status.
- [Backup policy](./Backup/README.md) — immutable release snapshots and restore procedure.
- [GPL-3.0 license](./LICENSE).
- [GitHub Actions JavaScript syntax workflow](../.github/workflows/youtube-controlpanel-js-check.yml) — syntax parsing only; not a browser test.

## Support

- [GitHub repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issues and bug reports](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Maintainer: @efem360](https://github.com/efem360)

Keep README.md and README.TR.MD synchronized in every project update.
