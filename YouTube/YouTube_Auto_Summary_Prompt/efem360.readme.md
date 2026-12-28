<div align="center">

# ✦ efem360 YouTube Automatic Summary Prompt

### Automate YouTube's Native Ask Panel

**A userscript that opens YouTube's native Ask panel and submits a summary prompt, with keyboard controls for automation, chat visibility and playlist behavior.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Version](https://img.shields.io/badge/Version-0.19?style=for-the-badge)](./YouTube-Auto-Summary-Prompt.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

YouTube's Ask panel can be used to ask questions about a video, including requesting a summary. Repeating the same panel-opening and prompt-submission steps for every video can become repetitive.

efem360 YouTube Automatic Summary Prompt automates that interaction through YouTube's existing Ask interface. It locates the native panel, enters a summary prompt and submits it. It does not implement an independent AI model or generate summaries itself.

The summary response is produced by YouTube's own Ask feature and remains subject to account, region, rollout, video and service availability.

<a id="guide-features"></a>

## Main Features

- Opens YouTube's native Ask panel when the automation runs.
- Submits a summary prompt through the panel's own input.
- Supports automatic-summary enable/disable.
- Supports a manual run command.
- Supports a custom prompt.
- Supports playlist handling modes.
- Provides controls for closing the Ask panel.
- Provides shortcuts for live-chat visibility.
- Includes a diagnostic shortcut that writes information to the browser console.
- Includes a queue command for removing the first queue item.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| Alt+S | Enable or disable automatic summaries |
| Alt+R | Run a summary immediately |
| Alt+X | Close the Ask panel |
| Alt+C | Toggle live chat using YouTube's own control |
| Alt+Shift+C | Toggle chat visibility for the current video |
| Alt+P | Set a custom prompt; an empty value returns to automatic behavior |
| Alt+O | Change playlist mode: every video or once per list |
| Alt+H | Print diagnostics to the browser console |
| Alt+Q | Remove the first queue item without a confirmation prompt |

Keyboard shortcuts may conflict with browser shortcuts, operating-system shortcuts, or other extensions. Use them only when the YouTube page is active.

## Playlist Behavior

The script includes a playlist mode that determines whether automatic summary behavior runs for every video or only once per list.

The manual run shortcut is documented as an immediate action and ignores the playlist "once" restriction.

The script's stored state and prompt preferences are kept in browser localStorage, according to the current implementation notes.

## How the Automation Works

1. The userscript runs on a supported YouTube page.
2. It checks the current video and the state of the automation.
3. When required, it opens YouTube's native Ask panel.
4. It locates the panel's prompt input.
5. It enters the selected or default summary prompt.
6. It submits the prompt through YouTube's interface.
7. YouTube processes the request and renders its own response.

The script depends on YouTube's page controls and does not call a separate summary API.

## Requirements

- A browser with a compatible userscript manager.
- A supported YouTube watch page.
- The Ask feature enabled and available for the current account and video.
- A working internet connection.
- YouTube's Ask panel controls and input fields matching the selectors expected by the script.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the JavaScript file below.
3. Add the userscript to your manager.
4. Open or reload a YouTube watch page.
5. Use Alt+S to toggle automation or Alt+R to run a summary immediately.

[Install / open the userscript source](./YouTube-Auto-Summary-Prompt.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| Version | `0.19` |
| Execution timing | `document-idle` |
| Grants | `none` |
| Frame behavior | `@noframes` |
| External API | None declared |
| Persistent state | Browser `localStorage` |

The script does not declare Tampermonkey GM API permissions in its current metadata.

## Privacy and Data Handling

- The script stores prompt and automation state in browser localStorage.
- It does not define a separate project account system.
- It does not declare a project-owned summary server.
- It submits the prompt through YouTube's own Ask interface.
- Video and prompt processing are handled by YouTube's service.

The prompt and video context are subject to YouTube's own service behavior and policies. Do not assume that content submitted through Ask is processed only locally.

## Compatibility and Limitations

1. **Ask availability:** The feature must be enabled for the current account, region and video.
2. **Interface dependency:** YouTube may change panel labels, buttons, input elements or DOM structure.
3. **Service dependency:** The script automates the interface; YouTube generates the summary.
4. **Prompt behavior:** Custom prompt content depends on the current panel accepting text input.
5. **Playlist behavior:** The once-per-list mode depends on the script's local state and playlist navigation logic.
6. **Keyboard conflicts:** Browser or other extension shortcuts may overlap.
7. **No independent model:** The userscript does not contain or host an AI model.
8. **No guarantee of summary quality:** The result is generated by YouTube's Ask service.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The Ask panel does not open**

- Confirm that the current video/account exposes the Ask feature.
- Reload the watch page.
- Check whether YouTube changed the Ask panel controls.

**The prompt is not submitted**

- Confirm that the panel is fully loaded.
- Check whether the prompt field is available.
- Inspect the browser console for errors.

**Automatic summaries do not run for every playlist item**

- Check the current playlist mode with Alt+O.
- Use Alt+R to run immediately.
- Confirm that the current video has an available Ask panel.

**A keyboard shortcut does not work**

- Focus the YouTube page.
- Check for browser or extension shortcut conflicts.
- Confirm that another focused input is not consuming the key event.

## Development and Maintenance

When updating the script:

- Keep the distinction between automatic and manual runs.
- Document any changes to the keyboard shortcut map.
- Recheck Ask panel selectors and labels after YouTube updates.
- Keep playlist mode behavior consistent with the stored state.
- Do not describe YouTube-generated output as a result produced by this userscript.
- Update this document when prompt handling or persistence changes.

## Verification Status

This document describes the current source metadata and documented interaction model. It does not claim live testing across all YouTube accounts, regions, video types or Ask feature rollouts.

## Version History

| Version | Notes |
|---|---|
| 0.19 | Current documented version with native Ask panel automation, summary prompt submission, custom prompt, playlist mode and keyboard controls. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. Refer to the repository license and userscript metadata for distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Otomatik Özetleyici` |
| Version | `0.19` |
| Matched URLs | `*://www.youtube.com/*`<br>`*://youtube.com/*`<br>`*://m.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Auto_Summary_Prompt` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js` |

### Browser APIs Used in the Source

- `MutationObserver`
- `requestAnimationFrame`
- `setInterval`
- `setTimeout`
- `localStorage / sessionStorage`
- `document.cookie`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

### DOM Integration Points

- `ytd-engagement-panel-section-list-renderer`
- `yt-chat-input-view-model`
- `button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next`
- `ytd-engagement-panel-section-list-renderer[target-id]`
- `#chat-container`
- `#panels-full-bleed-container`
- `#panels`
- `ytd-live-chat-frame`

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

No additional `@connect` permission is declared. This alone does not make a claim about ordinary requests to the page's own origin.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./YouTube-Auto-Summary-Prompt.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
