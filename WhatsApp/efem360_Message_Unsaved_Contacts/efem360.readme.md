<div align="center">

# ✦ efem360 WhatsApp Message Unsaved Contacts

### Start a WhatsApp Chat Without Saving the Number

**A small WhatsApp Web userscript that opens a chat for a manually entered phone number without adding that number to the address book.**

[![Platform](https://img.shields.io/badge/Platform-WhatsApp%20Web-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://web.whatsapp.com/)
[![Version](https://img.shields.io/badge/Version-2.2.0-2563EB?style=for-the-badge)](./efem360-WhatsApp-Message-Unsaved-Contacts.js)
[![Type](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Main Features](#guide-features) · [Installation](#guide-installation) · [Technical Implementation](#guide-implementation) · [Limitations](#guide-limits) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

WhatsApp Web normally starts a conversation through the contact list or by using a direct phone-number chat URL. This userscript adds a small control to the chat-list navigation area so a user can enter a phone number and open the corresponding chat without first saving the number as a contact.

The script starts a chat only. It does not automatically compose or send a message.

<a id="guide-features"></a>

## Main Features

- Adds a phone-shaped button to the WhatsApp Web chat-list navigation area.
- Opens a compact phone-number input when the button is clicked.
- Removes non-digit characters from the entered number.
- Performs a basic length check requiring 7–15 digits.
- Opens the chat when the user presses Enter.
- Closes the input with Escape or an outside click.
- Uses a MutationObserver to restore the button if WhatsApp rebuilds the navigation UI.
- Positions the input relative to the button and available viewport space.

## User Interface Placement

The script looks for the chat-list header and navigation footer area:

- `header[data-testid="chatlist-header"]`
- `[data-testid="navbar-footer-section"]`

It inserts its control near the navigation area containing the existing Media control.

The input is positioned as an overlay near the button. Its horizontal placement is adjusted according to available viewport space so that it remains visible.

The script uses dedicated element IDs to avoid creating duplicate controls when the page is re-rendered.

## Number Processing

The input is normalized by removing characters that are not digits.

The script then performs a basic length check. Numbers containing fewer than 7 or more than 15 digits are rejected by this check.

The user must include the international calling code. For example:

`905551234567`

The script does not infer a country code from the browser locale, SIM card, or WhatsApp account.

This is only a basic format check. It does not verify that the number is assigned, active, or registered with WhatsApp.

## Chat Navigation

After validation, the script navigates to WhatsApp Web's phone-number chat-start URL pattern:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

The number is inserted into the `phone` query parameter.

The navigation asks WhatsApp Web to open the chat flow for the supplied number. WhatsApp determines whether a conversation can be opened.

### Important: No Automatic Message Sending

The userscript does not send a message automatically. It does not click the Send button, enter a message body, or bypass WhatsApp's normal conversation interface.

The user remains responsible for composing and sending any message.

## How to Use

1. Open WhatsApp Web and sign in.
2. Find the phone icon in the chat-list navigation area.
3. Click the icon to open the number input.
4. Enter the phone number with its country calling code.
5. Press Enter to open the chat.
6. Continue in WhatsApp's normal conversation interface.

Use Escape or click outside the input to close it without navigating.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager.
2. Open the source file linked below.
3. Add the userscript to your manager.
4. Open or reload WhatsApp Web.

[Install / open the userscript source](./efem360-WhatsApp-Message-Unsaved-Contacts.js)

## Metadata and Runtime

| Metadata | Value |
|---|---|
| Website match | `https://web.whatsapp.com/*` |
| Version | `2.2.0` |
| Execution timing | `document-idle` |
| Grants | `none` |
| Frame behavior | `@noframes` |
| External libraries | None |
| External network API | None |
| Persistent storage | None |

<a id="guide-implementation"></a>

## Technical Implementation

The script creates its button, input wrapper, and stylesheet using native DOM APIs.

It observes the WhatsApp Web document for interface changes. If WhatsApp removes or rebuilds the relevant navigation area, the observer allows the script to detect the new structure and restore its button.

The script does not call a separate phone-number lookup service. The chat-start URL is handled by WhatsApp Web itself.

## Privacy and Data Handling

- The phone number is entered by the user.
- The script does not upload the number to a project-owned server.
- It does not store a contact list or phone-number history.
- It does not access the device address book.
- It does not send messages automatically.
- The entered number is included in the WhatsApp Web navigation URL.

WhatsApp processes the chat request according to its own service behavior and privacy policy.

## Compatibility

The script targets WhatsApp Web at `web.whatsapp.com`. It depends on the current chat-list header and navigation footer selectors.

WhatsApp Web is a dynamic single-page application. Changes to its test IDs, accessibility labels, or navigation layout may affect button placement.

<a id="guide-limits"></a>

## Limitations

1. **Country code required:** The user must enter the international calling code.
2. **Basic validation only:** A 7–15 digit length check does not establish that the number is valid or registered.
3. **No contact lookup:** The script does not query the address book or determine whether the number is saved.
4. **No automatic message:** It only opens the chat flow; sending remains a manual action.
5. **WhatsApp dependency:** WhatsApp decides whether the supplied number can be opened.
6. **DOM dependency:** Changes to the navigation selectors may prevent button insertion.
7. **No persistent settings:** The script does not save phone numbers or user preferences.

<a id="guide-troubleshooting"></a>

## Troubleshooting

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

## Development and Maintenance

When updating this script:

- Preserve the distinction between opening a chat and sending a message.
- Keep number normalization and validation behavior documented.
- Recheck the chat-list header and navigation insertion point after WhatsApp UI changes.
- Ensure the input remains above the surrounding interface and is not obscured.
- Avoid adding phone-number storage unless explicitly required and documented.

## Verification Status

This document describes the current source behavior and metadata. It does not claim that every phone number, WhatsApp account state, or browser layout has been tested live.

## Version History

| Version | Notes |
|---|---|
| 2.2.0 | Current documented version with navigation button, phone input, basic number validation, chat URL navigation, and dynamic UI restoration. |

## License and Attribution

Developed by **Kemal Kalender (efem360)**. See the repository license and userscript metadata for distribution terms.

## Detailed Runtime and Integration Reference

### Supported Page and Execution

The userscript matches `https://web.whatsapp.com/*`, runs at `document-idle`, and uses `@noframes`. It declares `@grant none`, has no `@connect` host, and does not use a separate phone-number lookup service.

### Interface Placement

The script identifies the chat-list header using `header[data-testid="chatlist-header"]` and the navigation footer using `[data-testid="navbar-footer-section"]`. It places its phone control in the chat-list navigation area near the existing Media control.

The button, input wrapper, and stylesheet use dedicated IDs:

- `efem360-unsaved-contact-button`
- `efem360-unsaved-contact-input`
- `efem360-unsaved-contact-wrapper`
- `efem360-unsaved-contact-style`

These IDs allow the script to detect its own interface and avoid inserting duplicate controls when WhatsApp rebuilds the navigation.

### Number Validation and Normalization

The input is normalized by removing every character that is not a digit. The resulting value must contain between 7 and 15 digits. The script does not infer a country calling code; the user must enter it explicitly.

This check is intentionally limited to length and digit normalization. It does not validate a country's numbering plan, confirm that the number is assigned, or determine whether the number is registered with WhatsApp.

### Chat-Start Navigation

After the local validation succeeds, the script constructs WhatsApp Web's chat-start URL using the normalized number in the `phone` parameter:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

WhatsApp Web receives and processes that navigation. The userscript does not query a third-party phone-number database and does not add the number to the device address book.

### Interaction and Positioning

The input can be opened from the phone button, submitted with Enter, and dismissed with Escape or an outside click. Its position is calculated relative to the button and the available viewport so that the input remains visible instead of being hidden behind adjacent WhatsApp panels.

A `MutationObserver` watches for WhatsApp navigation changes and allows the control to be restored if the relevant header or footer is rebuilt.

### Privacy and Data Flow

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

### Manual Regression Checklist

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

### Maintenance Notes

When WhatsApp changes its chat-list navigation, re-check the header and footer selectors and the Media-control insertion point. Keep the number-length rule, international calling-code requirement, and chat-start URL documented together. Do not describe the script as a message sender: its responsibility is to open the chat flow only.

## Project Links

- [Userscript source](./efem360-WhatsApp-Message-Unsaved-Contacts.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 WhatsApp Kayıtsız Kişilere Mesaj Gönder` |
| Version | `2.2.0` |
| Matched URLs | `https://web.whatsapp.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/WhatsApp/efem360_Message_Unsaved_Contacts` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js` |

