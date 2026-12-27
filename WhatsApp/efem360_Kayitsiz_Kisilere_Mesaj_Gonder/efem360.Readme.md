# WhatsApp Message Unsaved Contacts

A Tampermonkey userscript that opens a WhatsApp Web chat for a phone number that is not saved in the user's address book.

## Features

- Adds a phone-shaped button to the navigation area below the WhatsApp Web chat-list header.
- Opens a phone-number input when the button is clicked.
- Removes non-digit characters from the entered value.
- Performs a basic length check for numbers containing 7–15 digits.
- Pressing Enter navigates to WhatsApp's phone-number chat-start URL.
- Escape or clicking outside the input closes it.
- Uses a MutationObserver to reinsert the button when WhatsApp rebuilds the relevant interface.

## Usage

1. Open WhatsApp Web and make sure you are signed in.
2. Click the phone icon in the chat-list navigation area.
3. Enter the phone number with its country calling code, for example `905551234567`.
4. Press Enter. WhatsApp will attempt to open the chat for that number.

## Technical implementation

The script looks for `header[data-testid="chatlist-header"]` and `[data-testid="navbar-footer-section"]`. It inserts the button near the element containing the `aria-label="Medya"` button. The input is fixed-positioned and placed to the left or right of the button based on available viewport space.

Chat navigation uses this WhatsApp Web URL pattern:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

## Scope and limitations

- The phone number must include its country calling code; the script does not add one automatically.
- The script only attempts to open the chat. It does not compose or send a message automatically.
- It does not check in advance whether the number is registered with WhatsApp.
- Changes to WhatsApp Web's DOM selectors or interface layout may affect button insertion.
- The number-length check is only basic format validation; it does not prove that a number is valid or registered on WhatsApp.

## Technical details

- Match: `https://web.whatsapp.com/*`
- Version: 2.2.0
- Run at: `document-idle`
- Grant: `@grant none`
- Excludes frames: `@noframes`
- No external libraries or network requests.

## Source file

[Open the JavaScript file](./efem360-WhatsApp-Kayitsiz-Kisilere-Mesaj-Gonder.js)
