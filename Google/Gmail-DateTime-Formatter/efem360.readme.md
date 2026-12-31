<div align="center">

# ✦ efem360 Gmail DateTime Formatter

**A lightweight, multilingual Tampermonkey userscript that standardizes Gmail date and time displays.**

[![Platform: Google](https://img.shields.io/badge/Platform-Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 2.5.1](https://img.shields.io/badge/Version-2.5.1-2563EB?style=for-the-badge)](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js)
[![License](https://img.shields.io/badge/License-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/efem360.readme.tr.md)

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

**efem360 Gmail DateTime Formatter** is a lightweight browser userscript designed to improve how dates and times are displayed in Gmail.

Gmail uses localized date formats depending on the user's language settings. This can result in different date representations across accounts and interfaces.

This userscript standardizes supported date formats into a consistent format:

<box></box>

```text
DD.MM.YY HH:MM
```

**Example:**

```text
17.04.26 18:49
```

Instead of displaying different localized date formats, the script provides a uniform presentation directly within Gmail.

It works automatically in the background and requires no additional configuration.

#### Key Highlights

- **Universal Date Presentation:** Standardizes supported localized date formats.
- **Multilingual Month Recognition:** Recognizes month abbreviations from multiple languages.
- **Automatic Time Display:** Includes the time alongside the date.
- **Dynamic Content Detection:** Detects newly loaded Gmail content.
- **MutationObserver Technology:** Monitors relevant DOM changes without continuous polling.
- **Lightweight Architecture:** Designed to minimize unnecessary browser operations.
- **Native Gmail Integration:** Modifies existing date displays without introducing additional interface elements.
- **No Configuration Required:** Works automatically after installation.

<a id="chapter-project-2"></a>

### 📌 About the Project

The primary purpose of this project is to make Gmail's date and time information more consistent and easier to read.

Gmail may display dates differently depending on the interface language, regional settings, and the context in which a message appears.

For example:

| Gmail Language | Localized Date | Formatted Output |
|---|---|---|
| Turkish | `17 Nis 2026 Cum 18:49` | `17.04.26 18:49` |
| English | `17 Apr 2026 Fri 18:49` | `17.04.26 18:49` |
| German | `17 Mär 2026 Di 18:49` | `17.03.26 18:49` |
| French | `17 avr 2026 ven 18:49` | `17.04.26 18:49` |

The resulting format remains consistent regardless of the recognized source language.

#### Main Objectives

- Provide a consistent date and time format.
- Reduce visual inconsistencies between different Gmail language settings.
- Display the time without requiring users to open individual messages.
- Automatically process dynamically loaded email content.
- Maintain Gmail's original interface and layout.
- Keep resource consumption as low as reasonably possible.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### ✨ Features

#### 1. Standardized Date & Time Format

The script converts recognized Gmail date information into a consistent format.

**Standard output:**

```text
DD.MM.YY HH:MM
```

**Examples:**

| Original Date | Formatted Date |
|---|---|
| `17 Nis 2026 Cum 18:49` | `17.04.26 18:49` |
| `05 Oca 2026 Pzt 09:15` | `05.01.26 09:15` |
| `22 Kas 2026 Paz 14:30` | `22.11.26 14:30` |

The format uses:

- Two-digit day.
- Two-digit month.
- Two-digit year.
- 24-hour time representation.

#### 2. Multilingual Month Recognition

Gmail's displayed date information may contain month abbreviations from different languages.

The script includes a multilingual month recognition system.

Supported month abbreviations include:

| Language | Examples |
|---|---|
| Turkish | Oca, Şub, Mar, Nis, May |
| English | Jan, Feb, Mar, Apr, May |
| German | Jan, Feb, Mär, Apr, Mai |
| French | Janv, Févr, Mars, Avr, Mai |
| Spanish | Ene, Feb, Mar, Abr, May |
| Italian | Gen, Feb, Mar, Apr, Mag |
| Portuguese | Jan, Fev, Mar, Abr, Mai |

Additional month abbreviations are included in the source code.

**Important:** Language support depends on the date structure and month abbreviations returned by Gmail. Not every regional variation is guaranteed to be recognized.

#### 3. Automatic Dynamic Content Detection

Gmail uses a dynamic interface that loads and updates content without necessarily refreshing the entire page.

The script uses JavaScript's `MutationObserver` API to monitor relevant changes.

This allows it to detect:

- Newly loaded emails.
- Updated date elements.
- Dynamically inserted message content.
- Changes to relevant date attributes.

There is no continuous two-second polling loop.

#### 4. Lightweight DOM Processing

The script processes existing date elements and monitors newly added content.

Its architecture is designed to avoid unnecessary repeated operations.

Key characteristics:

- No permanent polling interval.
- No additional interface panels.
- No unnecessary external libraries.
- No additional user configuration.
- No separate background service.

#### 5. Native Gmail Appearance

The script modifies existing Gmail date elements rather than creating a separate date display.

The original interface is preserved as much as possible.

The formatted date is displayed:

- In the existing date location.
- On a single line.
- With a compact font size.
- Without introducing additional interface components.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://mail.google.com/mail/*` |
| Excluded pages | `https://mail.google.com/mail/*/blank`, `https://mail.google.com/mail/*/help` |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `2.5.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js). The **Raw** button there opens the same installation file. Managers that support update checks use the `@updateURL` and `@downloadURL` entries in the installed copy. You can also start an update check from your manager.

<a id="chapter-installation-1"></a>

### 🚀 Installation

#### Requirements

The following are required:

- A supported desktop browser.
- The Tampermonkey browser extension.
- An active Gmail account.

#### 1. Install Tampermonkey

Install the Tampermonkey extension for your browser.

**Official Website:**

https://www.tampermonkey.net/

#### 2. Install the Userscript

Open the following installation link:

**[Install efem360 Gmail DateTime Formatter](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js)**

Tampermonkey will open the userscript installation screen.

Click **Install** to complete the installation.

#### 3. Getting Started

After installation:

1. Open Gmail.
2. Refresh the page.
3. Navigate through your inbox or open an email conversation.
4. The script automatically formats recognized dates.

No additional settings or manual activation are necessary.

<a id="chapter-installation-2"></a>

### 🔄 Update System

The project uses a single userscript file for installation and updates.

**Update URL:**

```text
https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js
```

When a new version is released, the existing userscript file is updated.

The version number in the userscript header is also updated accordingly.

Example:

```javascript
// @version      2.5.1
```

Tampermonkey can use the userscript update information to check for newer versions.

For release information:

[GitHub Releases](https://github.com/efem360/Gmail-DateTime-Formatter/releases)


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Open Gmail, compare recent and older dates, then switch labels.
2. **Expected result.** Recognized timestamps use the configured format after the list updates.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### ⚙️ Technical Architecture

#### Runtime Environment

The project is written in JavaScript and runs directly inside Gmail through Tampermonkey.

#### Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | Date processing and DOM manipulation |
| MutationObserver | Dynamic content detection |
| DOM API | Accessing and updating Gmail elements |
| Regular Expressions | Parsing localized date strings |
| Tampermonkey | Userscript execution and management |

#### Execution Strategy

The userscript runs using:

```javascript
// @run-at document-idle
```

This allows the initial page structure to become available before the script begins processing.

#### DOM Monitoring

The script monitors the following changes:

```javascript
observer.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['title', 'aria-label']
});
```

This configuration allows the script to detect relevant changes within Gmail's document structure.

#### Date Processing

The date conversion process consists of the following steps:

1. Locate Gmail date elements.
2. Read the full date from the `title` attribute.
3. Extract the day, month, year, weekday, and time.
4. Identify the month abbreviation.
5. Convert the month into its numerical representation.
6. Generate the standardized date string.
7. Update the existing date element.

#### Target Elements

The script identifies Gmail date elements using:

```css
span[title][aria-label]
```

The formatted result is applied to the first direct child span.

<a id="chapter-implementation-2"></a>

### Source-Level Implementation Reference

#### Supported Gmail Pages

The metadata targets `https://mail.google.com/mail/*` and excludes the `blank` and `help` routes. The userscript runs at `document-idle`, after Gmail has started constructing its page interface.

#### Date-Formatting Pipeline

The implementation separates locale recognition from display formatting:

1. It reads the visible date/time text and the associated title or accessibility label from the targeted Gmail elements.
2. It normalizes localized digits and text so that date components can be compared consistently.
3. It builds a month-name lookup using the locale catalogue and the browser's `Intl.DateTimeFormat` implementation.
4. It recognizes supported month names and common numeric date arrangements.
5. It identifies time values and localized AM/PM markers where they are present.
6. It formats recognized values into the configured compact display form: `DD.MM.YY HH:MM`.
7. It updates only the matching display element; it does not change the message's stored timestamp.

#### Dynamic Gmail Interface

Gmail is a single-page application. Message rows and conversation details can be inserted or updated after the first page load. The script therefore performs an initial scan and uses a `MutationObserver` to process relevant content that appears later.

The current source targets elements matching `span[title][aria-label]` and inspects the associated visible span. This is an implementation dependency on Gmail's current DOM and accessibility attributes, not a public Gmail API.

#### Runtime Metadata and Permissions

| Metadata | Current source value |
|---|---|
| Version | `2.5.1` |
| Match | `https://mail.google.com/mail/*` |
| Excluded routes | `*/blank`, `*/help` |
| Execution point | `document-idle` |
| Userscript grants | `none` |
| External `@connect` hosts | None declared |
| Persistent userscript storage | None used by the date formatter |

Because the script declares `@grant none`, it does not request a userscript-manager storage or network permission for its date-formatting operation.

#### Data Handling and Privacy

Date text is interpreted in the browser and updated in the page DOM. The script does not need to send message contents or timestamps to a project-owned server, and it declares no external translation or date-conversion endpoint. Gmail itself remains responsible for retrieving and storing the underlying messages.

#### Compatibility Boundaries

The output depends on the text Gmail exposes for each date element. A change to Gmail's localized wording, accessibility labels, title attributes, or message-row structure can prevent a date from being recognized. Unrecognized text, ambiguous numeric day/month layouts and impossible Gregorian dates remain untouched rather than being forced into an incorrect date. Dot-separated date components are distinguished from the actual time. Native text-only re-renders are reprocessed within the existing timestamp owner.

#### Manual Regression Checklist

1. Open Gmail in Turkish and English.
2. Check a message from today and a message from an earlier date.
3. Check date strings containing localized month names.
4. Check date strings using numeric month/day arrangements.
5. Check both 12-hour and 24-hour time displays where Gmail provides them.
6. Navigate between inbox, search results, and an open conversation.
7. Confirm that newly rendered messages are formatted after navigation.
8. Confirm that unrecognized or incomplete date text is not replaced with a fabricated value.
9. Confirm that Gmail's message content and stored timestamps are unchanged.

These are recommended regression checks; they are not a claim that every locale or Gmail layout has been tested live.

#### Maintenance Notes

When changing the locale catalogue or parser, update the supported-language description and test month names, digit normalization, and AM/PM markers together. When Gmail changes its DOM, verify the target selector and the relationship between the title, accessibility label, and visible text before changing the parser.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | not declared |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### 🔐 Privacy and Security

Privacy is an important consideration in this project.

**efem360 Gmail DateTime Formatter** operates locally within the user's browser.

#### Privacy Principles

- No user account system.
- No registration required.
- No analytics or tracking system.
- No external API requests.
- No remote database.
- No collection of email content.
- No transmission of email information to third-party servers.

#### Data Processing

The script reads date information from existing Gmail DOM elements and modifies their displayed text.

It does not need to access email bodies, attachments, contacts, or message contents to perform its intended function.

All date formatting operations are performed locally in the browser.

#### Permissions

The userscript does not require additional Tampermonkey API permissions.

```javascript
// @grant        none
```


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### ⚠️ Compatibility and Limitations

The script is designed specifically for Gmail's web interface.

#### Supported Environment

- Gmail Web.
- Tampermonkey-compatible browsers.
- Gmail interfaces using recognized date structures.
- Supported localized month abbreviations.

#### Limitations

- Gmail interface updates may change the DOM structure.
- Unrecognized month abbreviations will not be converted.
- Date formats with a different element structure may require additional handling.
- Some localized date formats may require further compatibility improvements.

The script does not modify Gmail's stored message dates or timestamps. It only changes how recognized dates are displayed in the browser.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Open Gmail, compare recent and older dates, then switch labels. Recognized timestamps use the configured format after the list updates. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist, not a claim of live site or cross-manager verification. The 2.5.1 candidate passed 30 controlled Node checks (seven baseline failures reproduced on 2.5.0, plus five time-first date cases protected after independent review). The tests execute the production script against synthetic elements and mutation records; they do not access Gmail or an actual userscript manager. Version 2.5.1 is published on [Greasy Fork](https://greasyfork.org/scripts/613903) from the stable source. A fresh native-manager acceptance run was not completed. See [Greasy Fork verification](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/GREASY-FORK.md).


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### 📋 Version History

| Version | Changes |
|---|---|
| 2.5.1 | Fix dot-separated date/time confusion, reject impossible Gregorian dates, restore formatting after native text-only re-render |
| 2.5.0 | Previous published source version |
| 2.4.0 | Multilingual month recognition and standardized date formatting |
| 2.3.0 | MutationObserver integration and removal of continuous polling |
| 2.2.0 | Initial date and time formatting implementation |

<a id="chapter-maintenance-2"></a>

### 🤝 Contributing

Suggestions, bug reports, and improvements are welcome.

If you encounter an issue:

1. Check whether the problem is reproducible.
2. Include your Gmail interface language.
3. Provide an example of the original date format.
4. Describe the expected output.
5. Open a GitHub Issue.

Contributions that improve language compatibility, performance, and reliability are welcome.


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](LICENSE) · [Source code](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### 📄 License

**Copyright:** © 2026 Kemal Kalender (efem360). Original project code is licensed under [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/LICENSE). Distributed derivatives must comply with GPL terms; private modifications need not be published. Third-party components retain their respective licenses.

This project is released under the **GNU General Public License v3.0 (GPL-3.0)**.

The GNU GPL-3.0 permits the use, study, modification, and distribution of the software, provided that the source code remains open, changes are documented, and any derivative works are distributed under the same license terms.

See the `LICENSE` file in the project repository for details.

---

<div align="center">
