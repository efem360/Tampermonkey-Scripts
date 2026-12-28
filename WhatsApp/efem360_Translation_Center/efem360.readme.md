# WhatsApp Translation Center

A Tampermonkey userscript for per-chat language preferences, incoming-message translation, and translating outgoing text inside WhatsApp Web.

## What problem does it solve?

It aims to reduce the need to copy messages into a separate translation tool when communicating across languages. Source and target language preferences are stored separately for each chat.

## Features

- Adds a translation-settings button to the conversation header.
- Provides source- and target-language selectors.
- Includes a broad language list supported by Google Translate.
- Stores preferences in Tampermonkey storage using the current chat name.
- Adds a translation to an incoming message when the message is clicked and automatic translation is enabled.
- Automatically translates text entered into its dedicated composer after a debounce delay.
- Can insert the translated result into WhatsApp's message composer.
- Uses Enter to attempt sending the translated message; Shift+Enter inserts a new line.
- Uses a MutationObserver to re-check interface elements when WhatsApp rebuilds its UI.

## Usage

1. Install the userscript in Tampermonkey and reload WhatsApp Web.
2. Open a conversation.
3. Click the translation icon in the conversation header.
4. Select the source and target languages.
5. Enable or disable automatic translation.
6. Click an incoming message to display its translation.
7. Type into the script's dedicated composer below the message area; translation is prepared automatically.
8. Press Enter to attempt sending the translated text through WhatsApp. Shift+Enter adds a line break.

## How it works

- Translation requests are sent to `https://translate.googleapis.com/translate_a/single`.
- Requests use Tampermonkey's `GM_xmlhttpRequest` API.
- Per-chat preferences are stored with `GM_getValue` and `GM_setValue`.
- The conversation header, message composer, and message text are located through WhatsApp Web DOM selectors.
- Incoming translations are cached for the current session.

## Scope and limitations

- The script uses a Google Translate web endpoint; it is not a guaranteed stable official developer API.
- An internet connection is required for translation.
- Changes to WhatsApp Web's DOM or accessibility labels may affect the integration.
- The per-chat storage key is based on the visible conversation name; chats with identical names may share settings.
- Incoming translation is triggered by clicking a message; the script does not continuously translate every message in the background.
- Sending relies on locating and clicking WhatsApp's send button. Actual sending depends on the current WhatsApp UI state.
- Text submitted to Google Translate is sent to a third-party translation service; consider this when handling sensitive content.
- This is not an official WhatsApp product and is not affiliated with WhatsApp or Meta.

## Technical details

- Match: `https://web.whatsapp.com/*`
- Version: `3.0.5`
- Run at: `document-idle`
- Grants: `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest`
- Network access: `translate.googleapis.com`
- Excludes frames: `@noframes`

## Source file

[Open the JavaScript file](./efem360-WhatsApp-Translation-Center.js)
