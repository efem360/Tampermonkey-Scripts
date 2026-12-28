# efem360 YouTube Control Panel

A Tampermonkey userscript that combines selected YouTube enhancements in one control panel.

## Current release

- **Stable Master Hub:** 2.3.3
- **2.4.0:** Preview available; not a stable release
- **Modules:** 19 (6 built-in and 13 bundled)
- **Userscript manager:** [Tampermonkey](https://www.tampermonkey.net/)
- **Maintainer:** [Kemal Kalender (@efem360)](https://github.com/efem360)
- **License:** GPL-3.0

**[Install or update Master Hub 2.3.3](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.3.3/Master-Hub.user.js)**

Open the panel with **Ctrl + Alt + Y**, or use the command registered in the Tampermonkey menu.


## Earlier installations

The two former top-level Master Hub directories contained the same 2.2.0 code. That version is preserved in the [2.2.0 archive](./Backup/Master-Hub-2.2.0-backup.user/efem360.readme.md). Update URLs pointing to either former directory require a new installation from the stable release link above. Keep one installed Master Hub copy enabled.

## 2.4.0 preview (in development)

A separate preview file is available; the stable `Master-Hub.user.js` remains at 2.3.3 and has not been replaced. The preview is based on the 2.3.3 source and introduces a responsive module grid with two columns where space permits with module search, an active-module-only filter, active/total counts, and per-module information/settings controls. Existing module keys and stored settings were retained in this preview edit.

- [Open the 2.4.0 preview userscript](./releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js)
- [Preview syntax workflow run #24](https://github.com/efem360/Tampermonkey-Scripts/actions/runs/47111486436) — passed `node --check`.
- No live browser test has been performed. Full bundled-module teardown, async error handling, Trusted Types review, host-specific behavior and mobile layout remain open work. See ROADMAP and the issue log.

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

Module states are stored through Tampermonkey storage. Built-in modules start and stop directly. Bundled modules currently use a page reload when their state is changed; the reload tears down the previous page context, including its page-scoped timers, observers and event listeners. The runner now stores an optional cleanup callback when a module returns one and handles late startup completion, but the bundled source modules do not all expose an in-place teardown callback yet. Do not interpret this as proof that each bundled module supports live teardown without a reload.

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

## Permissions and privacy

The userscript requests Tampermonkey APIs for storage, styles, menu commands, notifications, XMLHttpRequest, unsafeWindow, value-change listeners and script metadata. Network permissions in the active header include Return YouTube Dislike, YouTube and GitHub Gist endpoints. Review the permissions shown by Tampermonkey before installation.

The Rainbow Theme module itself adds CSS and does not introduce a new network endpoint. The active source currently creates a pass-through default Trusted Types policy for compatibility. Depending on the Tampermonkey execution world, this may weaken Trusted Types enforcement; a scoped replacement is tracked as an open issue and has not been browser-verified. Some standalone sources in the repository have additional requirements. The User Blocker source loads an external GM4 polyfill; the Age Restriction Bypass source sends requests through third-party proxy hosts. Neither source is integrated into Master Hub 2.3.1.

## Source scripts and integration decisions

Standalone source copies are available in the [incoming directory](./incoming/). The 2.2.0 snapshot is in [Backup](./Backup/).

- Rainbow Theme and Animations is integrated in 2.3.1.
- Smart Automatic Like overlaps with the built-in Automatic Like module; a second like engine is not started.
- User Blocker overlaps with the built-in Blacklist module and loads an external GM4 polyfill; it is not integrated as a second blocker.
- Comment Column and Layout Cleanup overlaps with the existing Move Comments to Side styling; it is not added as a duplicate module.
- Tabbed View and Age Restriction Bypass have byte-for-byte identical JavaScript bodies after their metadata headers. The Tabbed View source therefore does not implement its advertised tabbed interface and is not integrated.
- Age Restriction Bypass depends on third-party proxy hosts and is not integrated.

See the [incoming directory](./incoming/) for the available source folders and their individual guides.

## Verification status

The 2.3.1 source has been updated in the repository. A repository GitHub Actions workflow runs node --check against JavaScript files under this project directory. GitHub Actions run #10 for 2.3.3 completed successfully (run ID 47000458063). It ran node --check against all JavaScript files under this project directory. [View the 2.3.3 workflow run](https://github.com/efem360/Tampermonkey-Scripts/actions/runs/47000458063).

A syntax check is static validation only. It does not prove that YouTube DOM selectors, internal APIs, account-dependent behavior, SPA navigation or module behavior work in a live browser. No live Chrome + Tampermonkey end-to-end test was performed as part of this update.

## Version history and backups

- **2.3.3:** Current release — [Master-Hub.user.js](./releases/Master-Hub-2.3.3/Master-Hub.user.js)
- **2.3.2:** [Backup/Master-Hub-2.3.2-backup.user/Master-Hub-2.3.2-backup.user.js](./Backup/Master-Hub-2.3.2-backup.user/Master-Hub-2.3.2-backup.user.js)
- **2.3.1:** [Backup/Master-Hub-2.3.1-backup.user/Master-Hub-2.3.1-backup.user.js](./Backup/Master-Hub-2.3.1-backup.user/Master-Hub-2.3.1-backup.user.js)
- **2.3.0:** [Backup/Master-Hub-2.3.0-backup.user/Master-Hub-2.3.0-backup.user.js](./Backup/Master-Hub-2.3.0-backup.user/Master-Hub-2.3.0-backup.user.js)
- **2.2.0:** [Backup/Master-Hub-2.2.0-backup.user/Master-Hub-2.2.0-backup.user.js](./Backup/Master-Hub-2.2.0-backup.user/Master-Hub-2.2.0-backup.user.js)

Before publishing each future release, copy the exact currently released userscript into Backup, verify the copy by Git blob SHA (and SHA-256 when available), and only then replace the active file. Backups are immutable and must never be edited in place. See [Backup/README.md](./Backup/README.md).

## Project files

- [Changelog](./CHANGELOG.md) — released changes by version.
- [Roadmap](./ROADMAP.md) — planned work and priorities.
- [Incoming sources](./incoming/) — standalone scripts, metadata and integration status.
- [Backup policy](./Backup/README.md) — immutable release snapshots and restore procedure.
- [GPL-3.0 license](./LICENSE).
- [GitHub Actions JavaScript syntax workflow](../../.github/workflows/youtube-controlpanel-js-check.yml) — syntax parsing only; not a browser test.

## Support

- [GitHub repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issues and bug reports](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Maintainer: @efem360](https://github.com/efem360)

Keep README.md and README.TR.MD synchronized in every project update.


## License scope and source rights

Original code for which Kemal Kalender (efem360) holds the rights is licensed under [GPL-3.0-only](./LICENSE). Third-party sources retain their respective licenses and copyright notices. Previously granted MIT rights for archived versions are not revoked. See the [YouTube source provenance audit](https://github.com/efem360/YouTube-Master-Hub/blob/main/docs/LICENSING.md).
