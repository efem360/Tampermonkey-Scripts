<div align="center">

# ✦ efem360 Instagram Video Scrub Bar

### Custom Seeking, Buffer Progress and Playback-Speed Controls

**A video-control userscript for Instagram feed and Reels videos, adding a draggable timeline, time feedback, speed selection and keyboard seeking.**

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Version](https://img.shields.io/badge/Version-2.1.11-2563EB?style=for-the-badge)](./efem360-Instagram-Video-Scrub-Bar.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

</div>

---

## Overview

Instagram's native video interface does not always provide the seeking precision or playback-speed controls users want across feed and Reels playback.

efem360 Instagram Video Scrub Bar attaches a custom control bar to eligible video containers. It provides a draggable timeline, current/total time feedback, buffered-progress indication, playback-rate selection, and keyboard seeking for the active video.

The script modifies the browser-side video controls. It does not download videos, change account settings, or send media to an external service.

## Main Features

- Adds a custom seek bar below supported Instagram videos.
- Supports pointer-based seeking by dragging or clicking the timeline.
- Displays a time tooltip while seeking.
- Shows the buffered portion of the video separately from the played portion.
- Provides playback-rate choices: 0.5x, 0.75x, 1x, 1.25x, 1.5x and 2x.
- Uses the active video for keyboard seek actions.
- Seeks backward or forward by two seconds with the left and right arrow keys.
- Detects dynamically inserted video elements.
- Tracks Instagram's single-page navigation.
- Avoids binding the same video more than once.
- Uses animation-frame scheduling to update visual progress efficiently.

## Playback Controls

### Timeline Seeking

The custom timeline represents the video's duration. Pointer interaction selects a target position and updates the video playback time.

The tooltip displays the target time and total duration while the user interacts with the timeline.

### Buffered Progress

The bar distinguishes the portion of the video that has been buffered from the current playback position. This is a visual representation of the media element's available buffered ranges.

### Playback Speed

The speed menu offers the following rates:

| Rate | Meaning |
|---|---|
| 0.5x | Half speed |
| 0.75x | Three-quarter speed |
| 1x | Normal speed |
| 1.25x | Slightly faster |
| 1.5x | Faster |
| 2x | Double speed |

The selected rate is applied to the relevant video element through its playback-rate property.

### Keyboard Seeking

The script supports two-second seek steps for the active video:

| Key | Action |
|---|---|
| Left Arrow | Seek backward by two seconds |
| Right Arrow | Seek forward by two seconds |

Keyboard seeking is intended for use when a text-entry field is not focused, so normal text editing is not disrupted.

## Video Discovery and Lifecycle

Instagram dynamically creates and replaces video elements as users scroll and navigate.

The script uses several mechanisms to keep controls attached:

- A `MutationObserver` detects newly inserted DOM content.
- Video discovery scans eligible video elements.
- History/navigation hooks track single-page route changes.
- A periodic scan checks for videos that become available after the initial pass.
- A `WeakSet` prevents the same video element from being bound repeatedly.

The control bar is associated with the relevant video/container rather than being a separate global player.

## Interaction Handling

The script uses pointer interaction for the custom timeline and handles events in a way intended to prevent Instagram's native video controls from consuming the same interaction.

The active-video reference is used for keyboard seeking. When the page changes or a video is replaced, the script's discovery and binding logic must identify the current eligible element.

## Installation

1. Install and enable a userscript manager.
2. Open the JavaScript source file below.
3. Add it to your userscript manager.
4. Reload Instagram.
5. Open a feed, Explore, Reels, profile, or post page containing a supported video.

[Install / open the userscript source](./efem360-Instagram-Video-Scrub-Bar.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `2.1.11` |
| Execution timing | `document-start` |
| Grants | `unsafeWindow`, `GM_addStyle` |
| Frame behavior | `@noframes` |
| External API | None declared |
| Persistent user settings | None documented |

## Permissions and Page Context

The script declares `unsafeWindow` for page-context access and `GM_addStyle` for stylesheet injection.

The page-context reference is used to coordinate with Instagram's browser-side environment, including navigation-related behavior and the script's duplicate-injection guard.

The script does not declare cross-origin request, download, clipboard, or userscript storage grants.

## Privacy and Data Handling

- No account registration or project backend is defined.
- No external translation, analytics, or media service is used.
- No video is uploaded by the userscript.
- No persistent preference store is declared.
- Playback controls operate on video elements already rendered by Instagram.

Instagram's own media delivery and data processing remain outside the scope of this userscript.

## Compatibility

The metadata matches the Instagram web domains and excludes frames. The source targets feed and Reels video experiences and their dynamically generated page elements.

The implementation depends on Instagram's current video containers, page routes, and DOM structure. Changes to those structures may affect where the control bar appears or whether a video is recognized.

## Limitations

1. **DOM dependency:** Instagram can change video wrappers and element placement.
2. **Video availability:** A control can only be attached after an eligible video element is present.
3. **Playback restrictions:** The browser and media element determine whether a requested playback rate is accepted.
4. **Keyboard focus:** Seek shortcuts should not interfere with text inputs or editable controls.
5. **No persistent settings:** The current documentation does not describe a saved speed preference or configuration panel.
6. **Dynamic page behavior:** Route changes and lazy-loaded videos require the discovery logic to run successfully.
7. **No external playback engine:** The script controls Instagram's existing HTML video elements; it does not replace the player.

## Troubleshooting

**The control bar is missing**

- Confirm that the userscript is enabled on Instagram.
- Reload the page after installation.
- Check that the current page contains a video element.
- Try scrolling until the video has loaded.
- Inspect whether Instagram changed its video container structure.

**Seeking does not move the video**

- Confirm that the video has a valid duration.
- Check whether the video is still loading or has been replaced.
- Try the timeline after playback begins.

**Keyboard seeking does not work**

- Ensure that focus is not inside a text input, textarea, or editable element.
- Confirm that the intended video is the active video.
- Check whether another extension intercepts the same arrow keys.

**Playback speed does not change**

The available rates are applied to the browser's video element. Some media or browser states may constrain playback-rate changes.

## Development and Maintenance

When updating the script:

- Preserve the distinction between played and buffered progress.
- Keep the speed options synchronized between source and documentation.
- Verify that a video receives only one control bar.
- Recheck pointer-event behavior against Instagram's native controls.
- Confirm that keyboard handling respects editable fields.
- Update route coverage and lifecycle documentation when navigation logic changes.

## Verification Status

This document reflects the source metadata and documented implementation. It does not claim live browser verification for every Instagram route, video type, or browser.

## Version History

| Version | Notes |
|---|---|
| 2.1.11 | Current documented version with custom seeking, time/buffer display, six playback rates, keyboard seek steps and dynamic video discovery. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

## Project Links

- [Userscript source](./efem360-Instagram-Video-Scrub-Bar.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
