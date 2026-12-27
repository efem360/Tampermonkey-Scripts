# Instagram Block Instagram Story Seen Status

Intercepts selected GraphQL mutation requests used by Instagram to report that a story has been seen.

## Features

- Targets request bodies containing `PolarisAPIReelSeenMutation`, `PolarisStoriesV3SeenDirectMutation`, or `PolarisStoriesV3SeenMutation`.
- Aborts matching XMLHttpRequest submissions with `abort()`.
- Replaces matching fetch requests with an empty JSON response using HTTP status 200.
- Wraps the page-context `fetch` and `XMLHttpRequest.prototype.send` methods through `unsafeWindow`.
- Runs at `document-start` to intercept requests as early as possible.

## Installation

[Open the JavaScript userscript](./efem360-Instagram-Hikaye-Goruldu-Bilgisini-Engelle.js) and install it with Tampermonkey.

## Technical details

- Targets: `https://www.instagram.com/*` and `https://instagram.com/*`
- Execution: `document-start`
- Permission: `unsafeWindow`
- Does not run in frames: `@noframes`
- No external services or third-party scripts.

## Limitations

Interception is limited to request bodies that are strings and contain one of the mutation names above. This version does not read a body carried by a `Request` object passed to `fetch`; non-string XHR bodies are not matched either. Instagram may change mutation names or request formats.

For matching fetch requests, the script returns a synthetic successful response. The client may therefore assume that the request was processed by the server; the outcome depends on Instagram's current client implementation. This script has not been tested in a live Instagram browser session, so it cannot guarantee that every story-seen report is blocked.
