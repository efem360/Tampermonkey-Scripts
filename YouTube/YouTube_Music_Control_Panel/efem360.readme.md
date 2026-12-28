<div align="center">

# ✦ efem360 YouTube Music Control Panel

### YouTube Music Pro 7.0 — Playback, Audio and Local Cache Controls

**A standalone YouTube Music userscript with a floating panel for themes, anti-auto-pause, ad skipping, a five-band equalizer, single-track repeat and local audio caching.**

[![Platform](https://img.shields.io/badge/Platform-YouTube%20Music-FF0000?style=for-the-badge&logo=youtubemusic&logoColor=white)](https://music.youtube.com/)
[![Version](https://img.shields.io/badge/Version-7.0.0-2563EB?style=for-the-badge)](./YouTube-Music-Control-Panel.js)
[![License](https://img.shields.io/badge/License-MIT-2563EB?style=for-the-badge)](../../LICENSE)

**Developed by Kemal Kalender · efem360**

</div>

---

## Overview

YouTube Music distributes playback, audio, repeat and appearance controls across its interface. Additional options such as a multi-band equalizer and local audio caching require separate tools or custom behavior.

efem360 YouTube Music Control Panel brings these capabilities into a floating control panel. The 7.0.0 release includes theme options, anti-auto-pause behavior, ad skipping, a five-band equalizer, single-track repeat and local audio caching through IndexedDB.

This is an independent userscript for YouTube Music. It does not replace the official player or provide account-level Premium features.

## Main Features

- Floating YouTube Music control panel.
- Multiple interface themes.
- Anti-auto-pause behavior.
- Ad-skipping logic for supported player states.
- Five-band audio equalizer.
- Continuous single-track repeat.
- Local audio caching using IndexedDB.
- Persistent configuration in localStorage.
- Dynamic player/interface observation.
- Runtime guard against duplicate panel and listener initialization.

## Panel Sections

### Theme Controls

Theme options change the appearance of the YouTube Music interface through page styles. The exact appearance depends on the selected theme and the current YouTube Music DOM.

### Playback Behavior

The panel includes controls for supported playback behavior, including anti-auto-pause and single-track repeat.

Anti-auto-pause attempts to prevent selected automatic pause behavior. Single-track repeat attempts to replay the current track after it finishes.

### Ad Skipping

The source includes logic for skipping supported advertisement playback states. This is player-state handling, not a universal network-level ad blocker.

### Five-Band Equalizer

The equalizer provides five frequency bands for adjusting the audio output. It depends on the browser's available audio-processing path and YouTube Music's player implementation.

### Local Audio Cache

The script caches Opus audio chunks in IndexedDB. This cache is stored locally by the browser and can consume disk space.

The cache is not a cloud service, does not synchronize automatically between devices and may be removed when YouTube Music site data is cleared.

## Configuration Storage

The source stores preferences in localStorage using keys beginning with:

`ytm-pro4-`

The configuration helper reads and writes values based on their expected types. Boolean, numeric and serialized object values may be stored.

The audio cache is separate from configuration preferences and uses IndexedDB.

## Runtime and Page Lifecycle

The userscript runs at `document-start` and is injected into the page context.

YouTube Music is a single-page application. The source defines a runtime key on `window` so that re-evaluation during navigation does not initialize duplicate panels or event listeners in the same page context.

## Installation

1. Install and enable a userscript manager.
2. Open the source file below.
3. Add the userscript to the manager.
4. Open `music.youtube.com`.
5. Use the floating panel to configure themes, playback, equalizer and cache options.

[Install / open the userscript source](./YouTube-Music-Control-Panel.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://music.youtube.com/*` |
| Version | `7.0.0` |
| Internal runtime label | `YTM Pro v7.0` |
| Execution timing | `document-start` |
| Grants | `none` |
| Injection context | Page |
| Configuration storage | localStorage |
| Audio cache | IndexedDB |
| License | MIT |

## Privacy and Data Handling

- Configuration preferences are stored in the browser's localStorage for YouTube Music.
- Opus audio chunks are cached in local IndexedDB.
- The source does not define an efem360 cloud account or remote cache.
- Cache contents are not synchronized automatically between devices.
- The script interacts with YouTube Music's own player and playback pipeline.

YouTube Music's own streaming requests, account data and service processing remain governed by YouTube/Google.

## Storage and Performance

IndexedDB stores audio data locally and may use significant disk space depending on how much content is cached.

Storage quotas vary by browser and device. The browser may remove site data under storage pressure or when the user clears YouTube Music data.

The equalizer and audio-processing path may add CPU work, depending on browser implementation and the current player.

## Compatibility

The script targets `music.youtube.com` only.

It relies on YouTube Music's player internals, audio pipeline, advertisement state, DOM structure, localStorage and IndexedDB. A change in one of these systems can affect individual features without necessarily affecting the whole panel.

## Limitations

1. **YouTube Music only:** The script is not intended for the standard YouTube watch page.
2. **Player internals:** Audio and playback hooks depend on YouTube Music implementation details.
3. **Ad skipping:** The feature is not a universal network-level ad blocker.
4. **Pause prevention:** Anti-auto-pause cannot guarantee continuous playback in every situation.
5. **Local cache:** IndexedDB consumes browser storage and can be cleared.
6. **Browser differences:** Audio processing and storage limits vary.
7. **No cloud synchronization:** Preferences and cached data remain local to the browser profile.
8. **Service changes:** YouTube Music can change the player behavior relied on by the script.

## Troubleshooting

**The floating panel is missing**

- Confirm that the userscript is enabled on `music.youtube.com`.
- Reload the page.
- Check the browser console for initialization errors.
- Ensure another copy of the same userscript is not already active.

**Equalizer settings have no audible effect**

- Confirm that the current audio path supports the script's processing.
- Check browser audio output and permissions.
- Try another track.
- Review whether YouTube Music changed its audio pipeline.

**Audio cache is unavailable**

- Check whether IndexedDB is available for the site.
- Review browser storage restrictions.
- Remember that clearing YouTube Music site data removes the local cache.

**A feature stops working after an update**

Identify the affected feature first. YouTube Music may change player internals, ad states or audio processing independently.

## Development and Maintenance

When updating this script:

- Keep localStorage keys and panel controls synchronized.
- Keep IndexedDB audio cache separate from preference storage.
- Review cache growth and cleanup behavior.
- Recheck audio and player hooks after YouTube Music updates.
- Do not describe ad skipping as universal ad blocking.
- Preserve the duplicate-initialization guard.
- Update this document when panel sections, storage or playback behavior changes.

## Verification Status

This document reflects the current source metadata and documented feature set. It does not claim live testing across every browser, theme, equalizer setting, ad state or cache scenario.

## Version History

| Version | Notes |
|---|---|
| 7.0.0 | YouTube Music Pro 7.0 release with floating controls, themes, anti-auto-pause, ad skipping, five-band EQ, single-track repeat and IndexedDB audio cache. |

## License and Attribution

Developed by **Kemal Kalender (efem360)** under the MIT license declared in the userscript metadata. Refer to the repository license for distribution terms.

## Project Links

- [Userscript source](./YouTube-Music-Control-Panel.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
