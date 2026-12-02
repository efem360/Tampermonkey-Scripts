# efem360 YouTube Control Panel

A Tampermonkey userscript project that brings selected YouTube enhancements together under a central control panel.

## Current release

- **Master Hub:** 2.3.0
- **Userscript manager:** [Tampermonkey](https://www.tampermonkey.net/)
- **Maintainer:** [Kemal Kalender (@efem360)](https://github.com/efem360)
- **License:** GPL-3.0

**[Install or update Master Hub 2.3.0](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js)**

Open the panel with **Ctrl + Alt + Y**, or use the command registered in the Tampermonkey menu.

## Included modules

Master Hub 2.3.0 contains 18 modules: six built-in modules and 12 bundled source modules.

| Module | Function |
|---|---|
| Automatic Like | Likes the current video after the configured watch percentage is reached. |
| Blacklist | Filters videos, Shorts and comments from configured channels. |
| Auto-skip Shorts | Advances to the next Short near the end of the current one. |
| Hide Top Bar | Hides the YouTube masthead/header area. |
| Return Dislike Counts | Retrieves dislike information from the Return YouTube Dislike service. |
| Premium Logo | Applies a Premium-style appearance to the YouTube logo; it does not provide Premium access. |
| Move Comments to Side | Moves the comments area to a side column on wide layouts. |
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

## Usage and compatibility

Module states are stored through Tampermonkey storage. The six built-in modules are designed to start and stop directly from the panel. Bundled modules are initialized through the Master Hub runner.

**Known limitation in 2.3.0:** the bundled-module runner does not register a teardown callback on each module instance. The panel's stop path only invokes a module's `cleanup` callback when one is registered. As a result, disabling bundled modules is not currently guaranteed to remove their event listeners, observers, timers or injected UI. See [Sorunlar.txt](./Sorunlar.txt) for the audit findings. Do not treat the panel's OFF state as proof that every bundled feature has fully stopped.

YouTube Music Control Center is intended for `music.youtube.com`. The commenter-name module is configured for YouTube, YouTube Music and YouTube Studio. Other modules are subject to their host guards and source-script behavior.

## Permissions and privacy

The userscript requests Tampermonkey APIs for storage, styles, menu commands, notifications, XMLHttpRequest, `unsafeWindow` and value-change listeners. Network permissions include the Return YouTube Dislike service and GitHub Gist endpoints used by the subscriber highlighter. Review the permissions shown by Tampermonkey before installation.

Some source scripts may contact external services. In particular, the standalone age-restriction bypass source uses alternate proxy endpoints. Review its source and network behavior before installing it. It is not included in Master Hub 2.3.0.

## Source scripts

The `Kaynaklar/` directory contains the Master Hub 2.2.0 source snapshot and 18 standalone feature scripts. The six most recently added feature scripts are **not included** in Master Hub 2.3.0:

- Smart Automatic Like
- Rainbow Theme and Animations
- User Blocker
- Tabbed View
- Age Restriction Bypass
- Comment Column and Layout Cleanup

Some of these overlap with existing Master Hub features. The Tabbed View file currently has the same JavaScript body as the Age Restriction Bypass file; it does not implement the tab feature claimed by its name. See [Kaynaklar/README.md](./Kaynaklar/README.md) for the source inventory and notes.

## Verification status

The 2.3.0 source passed a JavaScript syntax parse check during this review. The six newly added standalone source files also passed syntax parsing after their metadata URL corrections. This is **static validation only**.

No end-to-end test was performed in a live YouTube session under Tampermonkey. DOM selectors, YouTube internal APIs, account-dependent behavior, navigation transitions and actual module teardown therefore remain unverified. The known defects found during static inspection are listed in [Sorunlar.txt](./Sorunlar.txt).

## Version history and backup

- **2.3.0:** Current Master Hub release — [Master-Hub.user.js](./Master-Hub.user.js)
- **2.2.0:** Preserved backup — [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js)

The 2.2.0 backup must remain unchanged.

## Documentation language

- English: [README.md](./README.md)
- Turkish: [README.TR.MD](./README.TR.MD)

Keep both files synchronized whenever project documentation changes.

## Support

- [GitHub repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issues and bug reports](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Maintainer: @efem360](https://github.com/efem360)

## Project documentation

- [Changelog](./CHANGELOG.md) — released changes by version.
- [Roadmap](./ROADMAP.md) — planned work, priorities and status definitions.
- [Contributing guide](./CONTRIBUTING.md) — code, review, testing and documentation rules.
- [Security policy](./SECURITY.md) — responsible vulnerability reporting and security practices.
- [License](./LICENSE) and [Turkish license guide](./LICENSE.TR.MD) — GPL-3.0 license text and Turkish explanation.
- [Backup guide](./Backup/README.md) — immutable snapshots and restore procedure.
- [Test documentation](./Tests/README.md) — [test plan](./Tests/TEST-PLAN.md) and [test results](./Tests/TEST-RESULTS.md).
- [Architecture](./Docs/ARCHITECTURE.md), [module catalog](./Docs/MODULES.md) and [permissions/privacy](./Docs/PERMISSIONS.md).
- [GitHub Actions syntax workflow](../.github/workflows/youtube-controlpanel-js-check.yml) — automated JavaScript parsing; it does not replace browser tests.

Turkish documentation is available in the corresponding `.TR.MD` files where provided. Keep language pairs synchronized. GitHub issue templates are stored in the repository-level `.github/ISSUE_TEMPLATE/` directory.

- [Turkish contributing guide](./CONTRIBUTING.TR.MD), [Turkish security policy](./SECURITY.TR.MD) and [English issue report](./Sorunlar.EN.txt).
