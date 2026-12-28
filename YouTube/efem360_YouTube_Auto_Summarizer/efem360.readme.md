<div align="center">

# ✦ efem360 YouTube Automatic Summarizer

**A userscript that opens YouTube's Ask panel, submits a summary prompt and provides keyboard controls for automation, chat visibility and playlist behavior.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Auto-Summarizer.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](./efem360.readme.tr.md)

**Kemal Kalender · efem360**

</div>

---

## 📖 Table of contents

- [1. About the project](#guide-project)
- [2. Features](#guide-features)
- [3. Supported pages and requirements](#guide-requirements)
- [4. Installation and updates](#guide-installation)
- [5. Usage and configuration](#guide-usage)
- [6. Architecture and source reference](#guide-implementation)
  - [Playlist Modes](#chapter-implementation-1)
  - [Prompt and Language Behavior](#chapter-implementation-2)
  - [How It Works](#chapter-implementation-3)
  - [Focus and Player Controls](#chapter-implementation-4)
  - [Metadata and Runtime](#chapter-implementation-5)
  - [Source-Level Technical Reference](#chapter-implementation-6)
- [7. Permissions, data and privacy](#guide-privacy)
- [8. Compatibility and limitations](#guide-limits)
- [9. Troubleshooting](#guide-troubleshooting)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
- [12. License and project links](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

YouTube's Ask panel can answer questions about a video and provide a summary when the feature is available. Opening the panel and entering a summary request manually for every video can be repetitive.

efem360 YouTube Automatic Summarizer automates that interface workflow. It opens YouTube's native Ask panel, enters a summary prompt in the selected language and submits it.

The userscript does not contain an independent AI model or generate the summary itself. YouTube's Ask service processes the request and returns the response.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Opens the native Ask panel on supported YouTube watch pages.
- Submits a summary prompt automatically.
- Supports automatic-summary enable/disable.
- Supports an immediate manual run.
- Supports a custom prompt.
- Supports playlist modes: every video or once per list.
- Provides shortcuts for closing the Ask panel.
- Provides shortcuts for live-chat visibility.
- Includes a diagnostic command.
- Includes a command to remove the first queue item.
- Manages focus so player shortcuts remain usable.
- Avoids scrolling the page during its automation flow.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `*://www.youtube.com/*`, `*://youtube.com/*`, `*://m.youtube.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `1.0.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](./efem360-YouTube-Auto-Summarizer.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Choose a summary language and trigger the summary command on a video with Ask.
2. **Expected result.** Check whether the prompt reflects the selected language.

<a id="chapter-usage-1"></a>

### Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| Alt+S | Turn automatic summaries on or off |
| Alt+R | Run a summary immediately; ignores the playlist once-per-list restriction |
| Alt+X | Close the Ask panel |
| Alt+C | Hide/show live chat using YouTube's own control |
| Alt+Shift+C | Hide/show live chat for the current video |
| Alt+P | Set a custom prompt; an empty value restores automatic prompt behavior |
| Alt+O | Switch playlist mode between every video and once per list |
| Alt+H | Print diagnostic information to the console |
| Alt+Q | Remove the first queue item without confirmation |

Keyboard shortcuts may conflict with browser shortcuts or other extensions. The YouTube page must be active for the script to receive the shortcut.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### Playlist Modes

The script supports two playlist behaviors:

- **Every video:** Request a summary for each supported video as playlist navigation advances.
- **Once per list:** Run the automatic summary flow once for the current playlist sequence.

Alt+R is a manual immediate action and is documented as ignoring the once-per-list restriction.

<a id="chapter-implementation-2"></a>

### Prompt and Language Behavior

The script uses YouTube's own Ask input. It can use the default summary prompt or a custom prompt configured through Alt+P.

The source description identifies a selected-language summary prompt. The language selection and prompt text are part of the userscript's own input logic; the generated summary remains YouTube's output.

<a id="chapter-implementation-3"></a>

### How It Works

1. The userscript runs on a supported YouTube page.
2. It checks the current video and automation state.
3. When a summary is required, it opens the native Ask panel.
4. It waits for the panel's input control.
5. It enters the default or custom prompt.
6. It submits the prompt through the YouTube interface.
7. YouTube processes the request and renders its response.

The script does not call a separate summary endpoint.

<a id="chapter-implementation-4"></a>

### Focus and Player Controls

The source comments explicitly state that the automation does not scroll the page and that the Ask input/chat buttons should not retain focus.

This is intended to preserve normal YouTube player shortcuts such as L, J, K and Space after the automation interacts with the panel.

<a id="chapter-implementation-5"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website matches | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| Version | `1.0.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| Frame behavior | `@noframes` |
| External API | None declared |
| Persistent state | Browser `localStorage` |

<a id="chapter-implementation-6"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 YouTube Otomatik Özetleyici` |
| Version | `1.0.0` |
| Matched URLs | `*://www.youtube.com/*`<br>`*://youtube.com/*`<br>`*://m.youtube.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Auto_Summarizer` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js` |

#### Browser APIs and DOM Integration

APIs found in source: `MutationObserver`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `localStorage/sessionStorage`, `document.cookie`

Example DOM selectors: `ytd-engagement-panel-section-list-renderer`, `yt-chat-input-view-model`, `button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next`, `ytd-engagement-panel-section-list-renderer[target-id]`, `#chat-container`, `#panels-full-bleed-container`, `#panels`, `ytd-live-chat-frame`

#### Storage, Network, and Dependencies

Literal storage keys: No literal-key storage call found.

No additional `@connect` permission is declared.

No `@require` dependency is declared.

#### Manual Verification and Maintenance

1. Check initialization and the primary feature on a matching page.
2. If DOM observation is used, test dynamic content and SPA navigation.
3. If storage is used, verify persistence after reload.
4. Verify declared external permissions and dependencies.
5. Confirm excluded URLs do not run the script.
6. Re-check selectors and metadata after site updates.

This section is based on source inspection; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | not declared |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### Privacy and Data Handling

- Prompt and automation preferences are stored in browser localStorage.
- The script does not define a project-owned summary server.
- It submits the prompt through YouTube's own Ask interface.
- YouTube processes the prompt and video context.
- The script does not claim that the request is processed only locally.

Review YouTube's own privacy and service terms before submitting sensitive video or prompt context through Ask.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets standard YouTube desktop and mobile watch pages. It does not target embedded players, live-chat pages or identity-persistence routes.

It depends on YouTube's current Ask panel labels, input structure, controls and page navigation behavior.

<a id="chapter-limits-2"></a>

### Limitations

1. **Ask availability:** The feature must be enabled for the current account, region and video.
2. **Interface dependency:** YouTube may change panel labels, input elements or DOM structure.
3. **Service dependency:** YouTube generates the summary; the userscript only automates the interface.
4. **Prompt dependency:** The custom prompt must be accepted by the current Ask input.
5. **Playlist state:** Once-per-list behavior depends on local state and playlist navigation.
6. **Keyboard conflicts:** Other browser or extension shortcuts may overlap.
7. **No independent model:** The userscript does not host or run an AI model.
8. **No output guarantee:** Summary quality and availability are determined by YouTube.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The Ask panel does not open**

- Confirm that Ask is available for the current account and video.
- Reload the watch page.
- Check whether YouTube changed the Ask panel controls.

**The prompt is not submitted**

- Wait for the panel to finish loading.
- Check whether the expected input field is present.
- Inspect the browser console for errors.

**Playlist automation runs only once**

- Check the current mode with Alt+O.
- Use Alt+R for an immediate manual run.
- Confirm that the playlist navigation state is recognized.

**Player shortcuts stop working**

The source is designed to avoid retaining focus in the Ask input and chat controls. If YouTube changes focus behavior, the focus-management logic may need an update.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Choose a summary language and trigger the summary command on a video with Ask. Check whether the prompt reflects the selected language. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document reflects the current source metadata and described interaction model. It does not claim live testing across all accounts, regions, video types or Ask feature rollouts.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Keep automatic and manual execution paths separate.
- Keep the keyboard shortcut table synchronized with source behavior.
- Recheck Ask panel selectors after YouTube updates.
- Preserve the no-scroll behavior.
- Verify that Ask controls do not retain focus after submission.
- Keep the playlist mode and stored state consistent.
- Do not attribute YouTube-generated summaries to the userscript.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented automatic Ask-panel summary workflow with custom prompt, playlist mode and keyboard controls. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](../../LICENSE) · [Source code](./efem360-YouTube-Auto-Summarizer.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](./efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)** under GPL-3.0. Refer to the repository license for distribution terms.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](./efem360-YouTube-Auto-Summarizer.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
