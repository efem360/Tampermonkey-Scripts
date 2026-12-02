<div align="center">

# ✦ efem360 YouTube Control Panel

### YouTube Master Hub · Modular Browser Enhancement Suite

**A centralized YouTube control panel built for Tampermonkey.**

Manage practical YouTube enhancements from one floating dashboard. Enable or disable individual modules, configure supported settings, keep your preferred options in Tampermonkey storage, and control several parts of the YouTube interface without installing a separate userscript for every included feature.

<br>

[![Userscript](https://img.shields.io/badge/Userscript-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![Version](https://img.shields.io/badge/Version-2.2.0-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel)
[![Modules](https://img.shields.io/badge/Modules-7-7C3AED?style=for-the-badge)](#modules)
[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Manager](https://img.shields.io/badge/Manager-Tampermonkey-00485B?style=for-the-badge)](https://www.tampermonkey.net/)

<br>

[⬇️ Get the Userscript](https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Master-Hub.txt) · [GitHub Repository](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel) · [Report an Issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Module Guide](#modules)

<br>

**One Panel. Seven Modules. Your YouTube, Your Controls.**

</div>

---

## Contents

- [Overview](#overview)
- [Highlights](#highlights)
- [Modules](#modules)
- [Control Panel](#control-panel)
- [Installation](#installation)
- [Usage](#usage)
- [Settings and Data Storage](#settings-and-data-storage)
- [Permissions and Network Access](#permissions-and-network-access)
- [Compatibility](#compatibility)
- [Troubleshooting](#troubleshooting)
- [Updating](#updating)
- [Privacy Notes](#privacy-notes)
- [Project Structure](#project-structure)
- [Roadmap and Scope](#roadmap-and-scope)
- [Credits](#credits)

---

## Overview

**efem360 YouTube Control Panel** is a modular userscript that adds a central management interface to YouTube. Its purpose is to bring several independent quality-of-life features together in one place and make them manageable through a single dashboard.

Rather than opening separate configuration screens or manually editing multiple scripts, users can open the Master Hub, review the available modules, and turn each feature on or off individually. Modules with configurable options also provide access to their settings from the same panel.

The project is designed around three principles:

1. **Centralized control:** Manage the included YouTube enhancements from one dashboard.
2. **Independent modules:** Enable only the features you want to use.
3. **Persistent preferences:** Save module states and supported settings through Tampermonkey's value storage.

The script runs on YouTube pages and works with YouTube's dynamically rendered interface. Since YouTube regularly changes its page structure, individual selectors and interface integrations may require maintenance over time.

### Project Information

| Item | Details |
|---|---|
| Project | efem360 YouTube Control Panel |
| Script name | YouTube Kontrol Merkezi • Master Hub |
| Current repository version | 2.2.0 |
| Developer | Kemal Kalender |
| GitHub | [@efem360](https://github.com/efem360) |
| Script manager | Tampermonkey |
| Main platform | YouTube |
| Main source file | `Master-Hub.txt` |
| Included modules | 7 |
| Script language | JavaScript |
| License metadata | MIT (as declared in the userscript header) |

---

## Highlights

- **Seven built-in modules:** A collection of YouTube interface and playback enhancements.
- **Central dashboard:** A single panel for module management.
- **Individual module switches:** Enable or disable each module independently.
- **Module descriptions:** View a short explanation of what each module does.
- **Per-module settings:** Open configuration panels for modules that expose settings.
- **Persistent module states:** Remember enabled and disabled states through Tampermonkey storage.
- **Persistent preferences:** Store supported module settings and counters.
- **Quick keyboard access:** Open or close the Master Hub with `Ctrl + Alt + Y`.
- **Tampermonkey menu commands:** Open the panel or disable all modules from the userscript menu.
- **Draggable interface:** Move the main panel around the page.
- **Notifications:** Receive visual feedback when modules are enabled, disabled, or when supported actions occur.
- **Independent cleanup:** The module manager calls a module's cleanup routine when that module is disabled, where one is defined.

---

<a id="modules"></a>

## Modules

The current 2.2.0 source contains seven modules. All modules are disabled by default on a fresh installation. Their enabled states are stored individually.

| # | Module | What it does | Settings |
|---:|---|---|---|
| 1 | 👍 Automatic Like | Likes a video after it reaches a user-defined playback percentage. Displays a target marker on the progress bar. | Yes |
| 2 | 🚫 Channel Blacklist | Hides content from listed channels, provides a blacklist panel, tracks hidden-content statistics, and can pause videos from blocked channels. | Yes |
| 3 | 📱 Auto-Advance Shorts | Automatically advances to the next YouTube Short when the current Short approaches its end. | Yes |
| 4 | ⬆️ Hide Top Bar | Hides the YouTube masthead area and reveals it when the pointer is moved over it. | No |
| 5 | 👎 Return Dislike | Restores dislike-count information using the Return YouTube Dislike service. | No |
| 6 | 💎 Premium Logo | Replaces the standard YouTube logo with a Premium-style logo. This is a visual modification only. | No |
| 7 | 💬 Move Comments to the Side | Repositions the comments column beside the video on sufficiently wide screens and hides selected page elements. | No |

### 1. Automatic Like

Automatically clicks the YouTube Like button after a video reaches the playback percentage selected by the user.

**Features**

- Set the like trigger from 0% to 100%.
- Use a default trigger of 50% on a fresh configuration.
- Display a red target marker on the video progress bar.
- Detect video navigation and reset the per-video like state.
- Avoid clicking the Like button again after the module has registered the video as liked.
- Keep a total like counter.
- Enable optional console debug messages.

**Settings**

| Setting | Description |
|---|---|
| Like percentage | Playback percentage at which the Like action is triggered |
| Debug mode | Enables additional module messages in the browser console |
| Total likes | Displays the stored count of likes performed by the module |
| Reset counter | Resets the stored like counter after confirmation |

**How it works**

The module checks the current video's playback progress and looks for YouTube's Like button. When the configured threshold is reached, it clicks the button if it is available and not already recognized as active.

The target percentage is also shown as a marker on the progress bar. The module monitors YouTube navigation so that the next video can be handled independently.

**Important:** The module interacts with the Like control on your signed-in YouTube account. Enable it only if you want videos to be liked automatically.

### 2. Channel Blacklist

The Channel Blacklist module helps hide content associated with channels that you do not want to see.

It includes a dedicated management panel for maintaining blocked channels and reviewing activity statistics.

**Features**

- Add channel names or handles to the blacklist.
- Add a channel using the inline block control where available.
- Maintain a whitelist for channel names that should be exempted.
- Search the saved blacklist.
- Review per-channel and total hiding statistics.
- Track hidden videos, Shorts, comments, and other detected content.
- Optionally hide Shorts-related sections.
- Optionally pause a video when it belongs to a blocked channel.
- Pause or resume blacklist scanning from its panel.
- Export the blacklist data.
- Clear saved blacklist entries through the panel.

**Blacklist panel**

The module's own panel includes:

- A channel count.
- A total detected-content counter.
- An add-channel field.
- A blacklist tab.
- A statistics tab.
- A settings tab.
- A channel search field.
- Clear and export actions.
- A pause/resume control.

**Available preferences**

| Preference | Purpose |
|---|---|
| Scan interval | Controls the configured blacklist scan timing |
| Hide comments | Includes supported comment elements in blacklist filtering |
| Pause blocked videos | Pauses and resets playback when a blocked channel is detected on a watch page |
| Hide Shorts | Hides supported Shorts shelves and entries |
| Show quick-add buttons | Displays inline controls for adding channels to the blacklist |
| Whitelist | Exempts matching channel names from blacklist matching |

The module stores channel entries and their statistics in Tampermonkey storage. It also includes compatibility handling for older saved blacklist entries that were stored as simple channel-name strings.

**Matching note:** The blacklist primarily matches channel names/handles detected in YouTube's page elements. YouTube may display channel names differently in different areas, so matching can vary depending on the page layout.

### 3. Auto-Advance Shorts

Automatically moves to the next Short when the current one is close to finishing.

**Features**

- Detect the current Shorts playback progress.
- Advance when playback reaches approximately 98%.
- Display a progress indicator near the lower-right area.
- Support YouTube's changing, dynamically loaded Shorts interface.

The module is intended to reduce the need to manually swipe or click through every Short.

**Note:** Automatic navigation depends on YouTube's Shorts player and page structure. Changes made by YouTube may affect detection or navigation.

### 4. Hide Top Bar

Hides the YouTube masthead area to provide more visible page space.

**Features**

- Hides the top header area.
- Reveals the header when the pointer moves over the relevant area.
- Reduces persistent interface elements while browsing.

This module changes the page presentation through CSS. It does not remove YouTube account features or change account settings.

### 5. Return Dislike

Displays dislike-count information using the external Return YouTube Dislike service.

**Features**

- Requests dislike information from the Return YouTube Dislike API.
- Adds dislike information to supported YouTube video interfaces.
- Uses YouTube's video context to associate information with the current video.

**External service:** [Return YouTube Dislike](https://returnyoutubedislike.com/)

The availability and accuracy of the displayed information depend on the external service, its data, and compatibility with YouTube's current interface.

### 6. Premium Logo

Replaces supported YouTube logo elements with a Premium-style logo.

**Features**

- Uses an embedded SVG-based logo.
- Includes separate logo artwork for light and dark page themes.
- Watches for theme changes and reapplies the appropriate logo styling.
- Can be disabled independently from the Master Hub.

This is a cosmetic interface change. It does not activate YouTube Premium, provide a subscription, or unlock Premium account features.

### 7. Move Comments to the Side

Rearranges the watch-page layout so that comments can appear beside the video on sufficiently wide screens.

**Features**

- Positions the comments area beside the video.
- Adjusts the layout for desktop viewport widths.
- Uses a dedicated comments column and a separate recommendations column.
- Applies responsive CSS rules for different screen widths.
- Hides selected promotional, advertising, and other interface elements.

The layout is designed primarily for wider screens. On smaller screens, the browser may not have enough horizontal space for the intended arrangement.

**Note:** This module changes the page layout with CSS. YouTube interface updates, browser zoom, window size, and other extensions may affect the final appearance.

---

## Control Panel

The Master Hub provides one place to manage the seven included modules.

### Opening the panel

There are two ways to open it:

1. Press **Ctrl + Alt + Y** while on a supported YouTube page.
2. Open the Tampermonkey extension menu and select **🎬 Giriş Panelini Aç/Kapat**.

The keyboard shortcut toggles the panel's visibility.

### Panel controls

| Control | Function |
|---|---|
| Module checkbox | Enables or disables the selected module |
| Information button | Displays a short description of the module |
| Settings button | Opens the settings screen for modules that support configuration |
| Close button | Closes the panel |
| Drag handle | Moves the panel to another position |

The panel header displays the module count and the number of currently enabled modules.

### Disable all modules

The Tampermonkey userscript menu includes:

**⚡ Tüm Modülleri Kapat**

Selecting this command saves every module as disabled and runs the available cleanup routines. This is useful when you want to temporarily return to the standard YouTube interface without uninstalling the userscript.

---

## Installation

### Requirements

- A supported desktop browser.
- The [Tampermonkey extension](https://www.tampermonkey.net/).
- Access to YouTube.
- An internet connection for YouTube itself and for features that use external services.

### Step 1 — Install Tampermonkey

Install Tampermonkey for your browser:

[https://www.tampermonkey.net/](https://www.tampermonkey.net/)

### Step 2 — Get the userscript

Open the main source file:

**[Master-Hub.txt — GitHub source](https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Master-Hub.txt)**

The repository currently stores the userscript with a `.txt` extension. To install it:

1. Open the source file on GitHub.
2. Select **Raw** and copy the complete source, or download the file.
3. If downloaded, rename the file from `Master-Hub.txt` to `Master-Hub.user.js`.
4. Open the renamed file in a text editor and copy its complete contents.
5. Open the Tampermonkey dashboard.
6. Create a new userscript.
7. Replace the editor contents with the copied source.
8. Save the script.

### Step 3 — Open YouTube

Visit or refresh:

[https://www.youtube.com/](https://www.youtube.com/)

The Master Hub will initialize on supported YouTube pages. All modules are disabled by default unless their saved states already exist in Tampermonkey.

### Step 4 — Open the control panel

Press **Ctrl + Alt + Y**, or use the Tampermonkey menu command.

Enable the modules you want and configure the available settings.

---

## Usage

A typical first-time setup looks like this:

1. Install the userscript in Tampermonkey.
2. Open YouTube.
3. Press **Ctrl + Alt + Y**.
4. Enable one module at a time.
5. Open its settings if a settings button is available.
6. Adjust the options and save them.
7. Refresh YouTube if a page element does not update immediately.

### Recommended approach

Enable modules individually rather than activating all of them at once. This makes it easier to identify which module is responsible if a page element behaves unexpectedly.

Some modules operate continuously while enabled, while others primarily apply CSS or respond to video navigation. Their behavior depends on the current YouTube page.

---

## Settings and Data Storage

The script uses Tampermonkey's `GM_getValue` and `GM_setValue` APIs to save module states and supported preferences.

### Stored information

Examples of values stored by the current source include:

| Data | Storage purpose |
|---|---|
| Module enabled states | Remembers which modules are enabled |
| Automatic Like percentage | Saves the selected playback threshold |
| Automatic Like debug setting | Remembers whether debug logging is enabled |
| Automatic Like counter | Keeps the module's like count |
| Blacklist entries | Saves blocked channel names and associated statistics |
| Whitelist entries | Saves channel-name exemptions |
| Blacklist preferences | Saves supported scanning, hiding, and playback preferences |

The script does not require a separate account or project server to store these preferences. Tampermonkey manages the userscript values in the browser.

### Important storage notes

- Stored values are associated with the userscript manager and browser profile.
- Clearing Tampermonkey data, removing the userscript, or changing browser profiles may affect saved preferences.
- Uninstalling the script may make its stored values unavailable.
- The project does not provide cloud synchronization or cross-device settings synchronization.
- The blacklist module includes compatibility handling for an older channel-list data format.

If you want to preserve your settings, avoid clearing Tampermonkey's userscript storage before making a backup.

---

## Permissions and Network Access

The userscript declares the following Tampermonkey capabilities:

| Permission | Purpose |
|---|---|
| `GM_getValue` | Read saved module states and preferences |
| `GM_setValue` | Save module states and preferences |
| `GM_addStyle` | Add shared CSS rules |
| `GM_registerMenuCommand` | Add Master Hub commands to the Tampermonkey menu |
| `GM_notification` | Request userscript-manager notifications |
| `GM_xmlhttpRequest` / `GM.xmlHttpRequest` | Provide userscript-managed HTTP request capability |
| `@connect returnyoutubedislikeapi.com` | Allow requests to the Return YouTube Dislike service |
| `@connect youtube.com` | Allow requests to the YouTube domain |

The current script specifically integrates the Return YouTube Dislike service. The declared request permissions do not mean that every module continuously sends network requests.

**External dependency:** Return Dislike information depends on the availability of the Return YouTube Dislike service. The other visual and page-management modules primarily interact with the YouTube page itself.

---

## Compatibility

### Supported page patterns

The userscript header targets:

- `https://www.youtube.com/*`
- `https://m.youtube.com/*`

It excludes:

- YouTube embed pages.
- YouTube live chat pages.

### Browser and interface considerations

- Tampermonkey must be enabled for the YouTube site.
- YouTube's interface is dynamic and can change without notice.
- Some modules rely on page elements and selectors that YouTube may rename or replace.
- Desktop-oriented layout modules may not look the same on narrow screens.
- Other extensions that modify YouTube's interface may conflict with this script.
- The current source is a JavaScript userscript and requires a compatible userscript manager.

The project does not claim compatibility with every browser, device, YouTube experiment, or third-party extension combination.

---

## Troubleshooting

### The panel does not open

- Confirm that Tampermonkey is enabled.
- Confirm that the userscript is enabled in the Tampermonkey dashboard.
- Refresh the YouTube page.
- Try the Tampermonkey menu command.
- Check whether another extension is intercepting the keyboard shortcut.

### The keyboard shortcut does not work

The shortcut is **Ctrl + Alt + Y**. Some operating systems, browser extensions, keyboard utilities, or browser-level shortcuts may intercept key combinations.

Use the Tampermonkey menu command as an alternative.

### A module does not appear to work

- Confirm that the module checkbox is enabled.
- Check whether the current page contains the element the module needs.
- Refresh the page and try again.
- Test the module without other YouTube layout or ad-related extensions.
- Check the browser console for errors.

### Automatic Like does not click the Like button

- Confirm that the video has a valid duration and is playing.
- Check the selected percentage.
- Make sure the Like button is available on the current YouTube layout.
- Check whether the video is already liked.
- Enable the module's debug mode and review the browser console.

### Blacklist entries do not hide a channel

- Check the saved channel name or handle.
- Confirm that the channel is not present in the whitelist.
- YouTube may render channel names differently in some sections.
- Some content types may not expose a channel name in a selector the module recognizes.

### Return Dislike information is missing

- The external Return YouTube Dislike service may be unavailable.
- The current video may not have data available.
- YouTube may have changed the relevant interface elements.
- Try again later.

### The comments layout looks incorrect

- Increase the browser window width.
- Check browser zoom.
- Temporarily disable other extensions that change YouTube's layout.
- Disable the Move Comments to the Side module to restore its original CSS contribution.

---

## Updating

The repository's current userscript file is:

`efem360-YouTube-ControlPanel/Master-Hub.txt`

[Open the latest source on GitHub](https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Master-Hub.txt)

The current userscript header does not define a dedicated `@updateURL` or `@downloadURL`. Therefore, do not assume that Tampermonkey will automatically retrieve updates from this repository.

To update manually:

1. Open the latest source file on GitHub.
2. Copy the complete contents.
3. Open the existing userscript in the Tampermonkey dashboard.
4. Replace the old source with the new source.
5. Save the script.
6. Refresh YouTube.

**Versioning note:** The repository source currently identifies itself as version **2.2.0**. The version displayed in this README describes that source file, not a separate or unreleased development build.

---

## Privacy Notes

The project is designed to keep its module preferences in Tampermonkey's local userscript storage. It does not require a project account or a dedicated efem360 backend.

Please keep the following in mind:

- YouTube page content is read to identify videos, channels, comments, and interface elements needed by enabled modules.
- The Automatic Like module can interact with your YouTube Like button when its configured threshold is reached.
- The Blacklist module stores channel names and related local statistics.
- The Return Dislike module relies on an external service to retrieve dislike information.
- Browser extensions with access to YouTube pages may be able to observe or modify the same page.
- This README does not constitute a formal security audit or a guarantee that the script is free of defects.

Review the source code and permissions before installing any userscript.

---

## Project Structure

Current repository folder:

```text
efem360-YouTube-ControlPanel/
├── Master-Hub.txt
├── Master-Hub-2.2.0-backup.user.js
├── YT-Subs-Filter.user.js
├── Youtube-Subscribed-Checker.user.js
├── YouTube-Music-Control.user.js
├── YouTube-Auto-Summarize.user.js
└── README.md
```

| File | Description |
|---|---|
| `Master-Hub.txt` | Main Master Hub userscript; published version 2.2.0 |
| `Master-Hub-2.2.0-backup.user.js` | Exact backup of the 2.2.0 source |
| `YT-Subs-Filter.user.js` | Standalone subscribed-channel recommendation filter |
| `Youtube-Subscribed-Checker.user.js` | Standalone subscribed-channel checker/highlighter |
| `YouTube-Music-Control.user.js` | Standalone YouTube Music enhancement suite |
| `YouTube-Auto-Summarize.user.js` | Standalone YouTube Ask/summary automation |
| `README.md` | Project documentation |

The four companion userscripts are separate projects bundled in the same repository folder for convenience. They are **not merged into Master Hub 2.2.0**, are **not controlled by its module switches**, and must be installed and updated separately. Do not install a companion if you already use the same standalone script from another source, because duplicate installations can cause repeated behavior.

---

## Companion Userscripts (Standalone)

The following source files are provided as separate Tampermonkey scripts. They are not part of the Master Hub runtime or its seven built-in modules.

| Script | Purpose | Matching site |
|---|---|---|
| [YT Subs Filter](./YT-Subs-Filter.user.js) | Filters recommendations to subscribed channels | YouTube |
| [Youtube Subscribed Checker](./Youtube-Subscribed-Checker.user.js) | Identifies/highlights subscribed channels | YouTube |
| [YouTube Music Control](./YouTube-Music-Control.user.js) | Adds an independent YouTube Music enhancement suite | YouTube Music |
| [YouTube Auto Summarize](./YouTube-Auto-Summarize.user.js) | Automates the YouTube Ask/summary workflow | YouTube |

### Installing a companion script

1. Open the desired `.user.js` file from the links above.
2. Open its **Raw** view; Tampermonkey should offer to install it. If it does not, copy the complete source into a new userscript in the Tampermonkey dashboard.
3. Review the script permissions and source before saving.
4. Refresh the relevant YouTube or YouTube Music page.

Each companion retains its own upstream metadata, permissions, and execution behavior. The YouTube Music script has different page and startup requirements from the main YouTube userscript; it remains separate rather than being injected through the Master Hub.

**Integration status:** The companion sources are published in this folder, but no claim is made that their controls have been integrated into the Master Hub panel. The published Master Hub source remains version **2.2.0** until a separately reviewed and tested integrated build is released.

---

## Roadmap and Scope

The documentation in this README describes the functionality present in the published **Master Hub 2.2.0** source file.

The project folder name and README do not, by themselves, indicate that additional standalone userscripts have been merged into the Master Hub. Only features present in the actual published source should be considered included.

Future development may improve:

- Compatibility with YouTube interface changes.
- Module lifecycle and cleanup behavior.
- Settings organization and usability.
- Accessibility and responsive layout.
- Documentation and troubleshooting guidance.
- Integration of additional features after their code has been reviewed and tested.

No future feature should be considered available until it is implemented in the userscript source and published in a release.

---

## Türkçe Dokümantasyon

### Yayınlanan ana sürüm

Bu klasördeki ana kontrol paneli kaynağı `Master-Hub.txt` dosyasıdır ve sürüm başlığı **2.2.0** olarak kalmaktadır. `Master-Hub-2.2.0-backup.user.js`, bu kaynağın yedek kopyasıdır.

### Ek userscript'ler

Aşağıdaki dört dosya aynı klasörde sunulur ancak ana panele entegre değildir; Tampermonkey'e ayrı ayrı kurulmaları gerekir:

- [YT Subs Filter](./YT-Subs-Filter.user.js): YouTube önerilerini abone olunan kanallarla sınırlandırır.
- [Youtube Subscribed Checker](./Youtube-Subscribed-Checker.user.js): Abone olunan kanalları YouTube arayüzünde belirginleştirir.
- [YouTube Music Control](./YouTube-Music-Control.user.js): YouTube Music için bağımsız geliştirme/denetim özellikleri sağlar.
- [YouTube Auto Summarize](./YouTube-Auto-Summarize.user.js): YouTube Ask/özet akışını otomatikleştirir.

### Kurulum

1. İstediğiniz `.user.js` dosyasını açın.
2. GitHub'da **Raw** görünümüne geçin; Tampermonkey kurulum ekranını açmalıdır.
3. Kurulum ekranı açılmazsa kaynak kodun tamamını Tampermonkey kontrol panelinde yeni bir betiğe yapıştırın.
4. İzinleri ve kaynak kodunu inceleyip kaydedin.
5. İlgili YouTube veya YouTube Music sekmesini yenileyin.

Aynı işlevi sağlayan başka bir userscript zaten kuruluysa yinelenen çalışmayı önlemek için ikinci kopyayı kurmayın.

**Önemli:** Bu dört ek betik, Master Hub'ın modül anahtarlarıyla yönetilmez. Ana panelle tek dosyada birleştirilmiş değillerdir. Ana kontrol panelinin yayımlanmış sürümü hâlâ **2.2.0**'dır. Entegre 2.3.0 sürümü yayımlanmış değildir.

---

## Credits

**Project author and maintainer:** [Kemal Kalender (@efem360)](https://github.com/efem360)

**Project repository:**  
[efem360/Tampermonkey-Scripts](https://github.com/efem360/Tampermonkey-Scripts)

**YouTube:**  
[https://www.youtube.com/](https://www.youtube.com/)

**Return YouTube Dislike:**  
[https://returnyoutubedislike.com/](https://returnyoutubedislike.com/)

---

<div align="center">

**efem360 YouTube Control Panel**

*Take control of your YouTube experience.*

[Back to top](#-efem360-youtube-control-panel)

</div>
