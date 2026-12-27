# YouTube Automatic Summarizer

**Script:** `Youtube-Otomatik-Soru-Sordur.js`  
**Platform:** YouTube

## Problem addressed

Opening YouTube's Ask panel and submitting a summary prompt manually for every video is repetitive.

## What it changes on the platform

Automatically opens YouTube's Ask panel, submits a summary prompt and uses keyboard shortcuts to control automation, the panel, live chat and playlist behavior.

## How it works

Finds controls and input fields in YouTube's native Ask panel, enters the prompt and submits it. Stores prompt and state preferences in localStorage.

## How to use

Alt+S toggles automatic summaries; Alt+R runs now; Alt+X closes Ask; Alt+C toggles live chat; Alt+Shift+C hides/shows chat for this video; Alt+P sets a custom prompt; Alt+O controls playlist mode; Alt+H opens diagnostics; Alt+Q removes the first queued item.

## Scope and limitations

The Ask feature must be available in your YouTube account. Changes to panel markup or labels can break automation; YouTube's own AI feature generates the summary.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Youtube-Otomatik-Soru-Sordur.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Youtube-Otomatik-Soru-Sordur.js)
