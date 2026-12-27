# YouTube Automatic Summarizer

**Script:** `efem360-YouTube-Otomatik-Ozetleyici.js`  
**Platform:** YouTube

## Problem addressed

Opening the Ask panel and typing a summary prompt for every video is repetitive.

## What it changes on the platform

Automatically opens the Ask panel and submits a summary prompt; shortcuts control automation, chat, the panel and playlist behavior.

## How it works

Controls YouTube's native Ask panel through its interface and stores prompt/state preferences in localStorage. It manages panel focus to preserve player shortcuts.

## How to use

Alt+S toggles automatic summaries; Alt+R runs now; Alt+X closes the panel; Alt+C toggles live chat; Alt+Shift+C hides/shows chat for this video; Alt+P sets a custom prompt; Alt+O selects playlist mode; Alt+H opens diagnostics; Alt+Q removes the first queued item.

## Scope and limitations

The Ask feature must be available in your account. Changes to YouTube's panel markup or labels can affect automation; YouTube's own AI generates the summary.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Otomatik-Ozetleyici.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Otomatik-Ozetleyici.js)
