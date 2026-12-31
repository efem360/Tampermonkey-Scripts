<div align="center">

# ✦ efem360 WhatsApp Message Unsaved Contacts

**A small WhatsApp Web userscript that opens a chat for a manually entered phone number without adding that number to the address book.**

[![Platform: WhatsApp](https://img.shields.io/badge/Platform-WhatsApp-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 2.2.1](https://img.shields.io/badge/Version-2.2.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360.readme.tr.md)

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
  - [User Interface Placement](#chapter-implementation-1)
  - [Number Processing](#chapter-implementation-2)
  - [Chat Navigation](#chapter-implementation-3)
  - [Metadata and Runtime](#chapter-implementation-4)
  - [Technical Implementation](#chapter-implementation-5)
  - [Detailed Runtime and Integration Reference](#chapter-implementation-6)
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

WhatsApp Web normally starts a conversation through the contact list or by using a direct phone-number chat URL. This userscript adds a small control to the chat-list navigation area so a user can enter a phone number and open the corresponding chat without first saving the number as a contact.

The script starts a chat only. It does not automatically compose or send a message.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="chapter-features-1"></a>

### Main Features

- Adds a phone-shaped button to the WhatsApp Web chat-list navigation area.
- Opens a compact phone-number input when the button is clicked.
- Removes non-digit characters from the entered number.
- Performs a basic length check requiring 7–15 digits.
- Opens the chat on trusted user Enter only; never sends a message.
- Closes the input with Escape or an outside click.
- Uses a MutationObserver to restore the button if WhatsApp rebuilds the navigation UI.
- Positions the input relative to the button and available viewport space.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://web.whatsapp.com/*` |
| Excluded pages | none declared |
| Startup phase | `document-idle` |
| Requested grants | `none` |

This script requests no privileged GM APIs. The manager still needs to honor its matching and startup rules.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `2.2.1`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js). The **Raw** button there opens the same installation file. Greasy Fork installations use the distribution service’s update mechanism; development-main update URLs are not embedded.


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Submit a test number with a country code.
2. **Expected result.** The chat opens for the normalized number. Sending a message remains a separate action.

<a id="chapter-usage-1"></a>

### How to Use

1. Open WhatsApp Web and sign in.
2. Find the phone icon in the chat-list navigation area.
3. Click the icon to open the number input.
4. Enter the phone number with its country calling code.
5. Press Enter to open the chat.
6. Continue in WhatsApp's normal conversation interface.

Use Escape or click outside the input to close it without navigating.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### User Interface Placement

The script looks for the chat-list header and navigation footer area:

- `header[data-testid="chatlist-header"]`
- `[data-testid="navbar-footer-section"]`

It inserts its control near the navigation area containing the existing Media control.

The input is positioned as an overlay near the button. Its horizontal placement is adjusted according to available viewport space so that it remains visible.

The script uses dedicated element IDs to avoid creating duplicate controls when the page is re-rendered.

<a id="chapter-implementation-2"></a>

### Number Processing

The input is normalized by removing characters that are not digits.

The script then performs a basic length check. Numbers containing fewer than 7 or more than 15 digits are rejected by this check.

The user must include the international calling code. For example:

`905551234567`

The script does not infer a country code from the browser locale, SIM card, or WhatsApp account.

This is only a basic format check. It does not verify that the number is assigned, active, or registered with WhatsApp.

<a id="chapter-implementation-3"></a>

### Chat Navigation

After validation, the script navigates to WhatsApp Web's phone-number chat-start URL pattern:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

The number is inserted into the `phone` query parameter.

The navigation asks WhatsApp Web to open the chat flow for the supplied number. WhatsApp determines whether a conversation can be opened.

#### Important: No Automatic Message Sending

The userscript does not send a message automatically. It does not click the Send button, enter a message body, or bypass WhatsApp's normal conversation interface.

The user remains responsible for composing and sending any message.

<a id="chapter-implementation-4"></a>

### Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://web.whatsapp.com/*` |
| Version | `2.2.1` |
| Execution timing | `document-idle` |
| Grants | `none` |
| Frame behavior | `@noframes` |
| External libraries | None |
| External network API | None |
| Persistent storage | None |

<a id="chapter-implementation-5"></a>

### Technical Implementation

The script creates its button, input wrapper, and stylesheet using native DOM APIs.

It observes the WhatsApp Web document for interface changes. If WhatsApp removes or rebuilds the relevant navigation area, the observer allows the script to detect the new structure and restore its button.

The script does not call a separate phone-number lookup service. The chat-start URL is handled by WhatsApp Web itself.

<a id="chapter-implementation-6"></a>

### Detailed Runtime and Integration Reference

#### Supported Page and Execution

The userscript matches `https://web.whatsapp.com/*`, runs at `document-idle`, and uses `@noframes`. It declares `@grant none`, has no `@connect` host, and does not use a separate phone-number lookup service.

#### Interface Placement

The script identifies the chat-list header using `header[data-testid="chatlist-header"]` and the navigation footer using `[data-testid="navbar-footer-section"]`. It places its phone control in the chat-list navigation area near the existing Media control.

The button, input wrapper, and stylesheet use dedicated IDs:

- `efem360-unsaved-contact-button`
- `efem360-unsaved-contact-input`
- `efem360-unsaved-contact-wrapper`
- `efem360-unsaved-contact-style`

These IDs allow the script to detect its own interface and avoid inserting duplicate controls when WhatsApp rebuilds the navigation.

#### Number Validation and Normalization

The input is normalized by removing every character that is not a digit. The resulting value must contain between 7 and 15 digits. The script does not infer a country calling code; the user must enter it explicitly.

This check is intentionally limited to length and digit normalization. It does not validate a country's numbering plan, confirm that the number is assigned, or determine whether the number is registered with WhatsApp.

#### Chat-Start Navigation

After the local validation succeeds, the script constructs WhatsApp Web's chat-start URL using the normalized number in the `phone` parameter:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

WhatsApp Web receives and processes that navigation. The userscript does not query a third-party phone-number database and does not add the number to the device address book.

#### Interaction and Positioning

The input can be opened from the phone button, submitted with Enter, and dismissed with Escape or an outside click. Its position is calculated relative to the button and the available viewport so that the input remains visible instead of being hidden behind adjacent WhatsApp panels.

A `MutationObserver` watches for WhatsApp navigation changes and allows the control to be restored if the relevant header or footer is rebuilt.

#### Privacy and Data Flow

| Data or operation | Behavior |
|---|---|
| Phone number entry | Supplied manually by the user |
| Normalization | Performed locally in the page |
| Number storage | No persistent number history is maintained |
| Address-book access | Not requested |
| Third-party lookup | None |
| Navigation | Number is included in the WhatsApp Web chat-start URL |
| Message sending | Not performed by the userscript |

The number is sent to WhatsApp as part of the requested chat navigation. WhatsApp then applies its own account, number, and availability checks.

#### Manual Regression Checklist

1. Confirm the button appears in the chat-list navigation area.
2. Open and close the input using the phone button.
3. Verify that spaces, plus signs, parentheses, and hyphens are removed from the input.
4. Verify that values shorter than 7 digits or longer than 15 digits are rejected.
5. Confirm that a country code is not guessed or added automatically.
6. Press Enter and verify that the intended number is placed in the chat-start URL.
7. Press Escape and click outside the input to verify dismissal.
8. Resize the viewport and confirm that the input remains visible.
9. Navigate between chats and verify that the button is restored without duplicates.
10. Confirm that no message is composed or sent automatically.

These are recommended regression checks, not a claim that all WhatsApp layouts or phone-number states have been tested live.

#### Maintenance Notes

When WhatsApp changes its chat-list navigation, re-check the header and footer selectors and the Media-control insertion point. Keep the number-length rule, international calling-code requirement, and chat-start URL documented together. Do not describe the script as a message sender: its responsibility is to open the chat flow only.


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

- The phone number is entered by the user.
- The script does not upload the number to a project-owned server.
- It does not store a contact list or phone-number history.
- It does not access the device address book.
- It does not send messages automatically.
- The entered number is included in the WhatsApp Web navigation URL.

WhatsApp processes the chat request according to its own service behavior and privacy policy.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### Compatibility

The script targets WhatsApp Web at `web.whatsapp.com`. It depends on the current chat-list header and navigation footer selectors.

WhatsApp Web is a dynamic single-page application. Changes to its test IDs, accessibility labels, or navigation layout may affect button placement.

<a id="chapter-limits-2"></a>

### Limitations

1. **Country code required:** The user must enter the international calling code.
2. **Basic validation only:** A 7–15 digit length check does not establish that the number is valid or registered.
3. **No contact lookup:** The script does not query the address book or determine whether the number is saved.
4. **No automatic message:** It only opens the chat flow; sending remains a manual action.
5. **WhatsApp dependency:** WhatsApp decides whether the supplied number can be opened.
6. **DOM dependency:** Changes to the navigation selectors may prevent button insertion.
7. **No persistent settings:** The script does not save phone numbers or user preferences.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### Troubleshooting

**The phone button is missing**

- Confirm that the userscript is enabled.
- Reload WhatsApp Web.
- Check whether the chat-list header and navigation footer are present.
- Inspect whether WhatsApp changed the relevant `data-testid` attributes.

**The chat does not open**

- Include the country calling code.
- Remove extensions or extra digits that do not belong to the destination number.
- Confirm that the number passes the basic length check.
- Allow WhatsApp Web to finish loading and process the navigation.

**The number is not registered**

The userscript cannot register a number with WhatsApp. It only opens the chat-start flow; WhatsApp determines whether the number is available.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

**2.2.1 controlled verification:** 8/8 synthetic DOM and mocked navigation checks passed, including first click, invalid number, rejecting synthetic Enter, explicit test-number empty-chat URL, Escape, navigation rehydration and first click afterwards. No live WhatsApp account, real recipient, sent messages or fresh manager test was used.


| Scenario | Manual check |
|---|---|
| First use | Submit a test number with a country code. The chat opens for the normalized number. Sending a message remains a separate action. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. The documentation revision did not include live site or cross-manager runtime tests.

<a id="chapter-verification-1"></a>

### Verification Status

This document describes the current source behavior and metadata. It does not claim that every phone number, WhatsApp account state, or browser layout has been tested live.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### Development and Maintenance

When updating this script:

- Preserve the distinction between opening a chat and sending a message.
- Keep number normalization and validation behavior documented.
- Recheck the chat-list header and navigation insertion point after WhatsApp UI changes.
- Ensure the input remains above the surrounding interface and is not obscured.
- Avoid adding phone-number storage unless explicitly required and documented.

<a id="chapter-maintenance-2"></a>

### Version History

| Version | Notes |
|---|---|
| 2.2.1 | First-click opening, single input after navigation rebuild, trusted user Enter only; GPL-3.0-only and stable distribution metadata. |
| 2.2.0 | Current documented version with navigation button, phone input, basic number validation, chat URL navigation, and dynamic UI restoration. |


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### License and Attribution

Developed by **Kemal Kalender (efem360)**. Licensed GPL-3.0-only; see the repository license and metadata.

<a id="chapter-license-2"></a>

### Project Links

- [Userscript source](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 WhatsApp Kayıtsız Kişilere Mesaj Gönder` |
| Version | `2.2.1` |
| Matched URLs | `https://web.whatsapp.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts` |
| Update URL | Distribution service / dağıtım hizmeti |
| Download URL | Distribution service / dağıtım hizmeti |
