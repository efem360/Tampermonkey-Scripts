# Search Gmail Conversation History

**Script:** `Search-Gmail-History.js`  
**Platform:** Google / Gmail

## Problem addressed

Finding previous correspondence with someone usually requires copying their email address and entering it manually in Gmail search.

## What it changes on the platform

Adds a mail icon beside email addresses in Gmail and Google Contacts to search for correspondence involving that address.

## How it works

Scans contact and email elements, then sends the selected address into a Gmail search when the icon is clicked. A MutationObserver follows dynamic page updates.

## How to use

Click the mail icon beside an address in Gmail or Google Contacts. Gmail opens a search for conversations matching that address.

## Scope and limitations

Depends on Google's contact markup and Gmail search behavior. Gmail controls the scope of returned results, and interface changes may affect icon placement.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Search-Gmail-History.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Search-Gmail-History.js)
