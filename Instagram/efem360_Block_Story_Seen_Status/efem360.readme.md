<div align="center">

# ✦ efem360 Instagram Story Seen Status Blocker

### Request-Level Blocking for Selected Story Seen Mutations

**A focused browser userscript that intercepts selected Instagram requests used to report story-view activity.**

This script targets three known mutation identifiers and handles matching requests at the page network API layer. It does not hide stories, change the viewer interface, or modify account settings.

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Userscript](https://img.shields.io/badge/Type-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)
[![Version](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-Instagram-Block-Story-Seen-Status.js)

**Developed by Kemal Kalender · efem360**

[Türkçe](./efem360.readme.tr.md)

[Installation](#guide-installation) · [Troubleshooting](#guide-troubleshooting)

</div>

---

## Overview

efem360 Instagram Story Seen Status Blocker attempts to prevent selected story-view reporting mutations from being submitted by Instagram's web client.

The implementation is deliberately narrow. It checks request bodies for the following mutation names:

- `PolarisAPIReelSeenMutation`
- `PolarisStoriesV3SeenDirectMutation`
- `PolarisStoriesV3SeenMutation`

When a matching string body is detected, the userscript applies a different interception result depending on the API used by the page.

This is request interception, not a guarantee that Instagram will never record a story view. Instagram can change its request names, payload formats, transport mechanisms, and server-side behavior without notice.

## What the Script Changes

The userscript wraps two page-context network methods:

| API | Matching request behavior |
|---|---|
| `XMLHttpRequest.prototype.send` | Aborts the matching XHR before the original send method is called. |
| `window.fetch` | Returns a locally created HTTP 200 JSON response containing an empty object instead of forwarding the matching request. |
| Non-matching requests | Continue through the original implementation. |

The script does not replace every request, block all Instagram traffic, or prevent unrelated account events.

## Request Matching

The matcher accepts only string request bodies. It checks whether the body contains one of the three mutation identifiers listed above.

The current implementation does not parse GraphQL variables or inspect arbitrary nested request objects. It performs a substring check against the supplied string.

### XMLHttpRequest

The original `send` method is retained before the wrapper is installed. When the body matches a known mutation name, the XHR is aborted and the original send method is skipped. Otherwise, the original method is invoked with the existing arguments and receiver.

### Fetch

The original page-context `fetch` method is retained. When the supplied `init.body` is a matching string, the wrapper resolves a synthetic `Response`:

- Status: `200`
- Content type: `application/json`
- Body: `{}`

Other fetch calls are delegated to the original function.

A `Request` object whose body is not supplied as a string in `init.body` is not inspected by the current matcher.

<a id="guide-installation"></a>

## Installation

1. Install and enable a userscript manager that supports the required page-context access.
2. Open the JavaScript source file below.
3. Add the userscript to the manager and confirm that it is enabled.
4. Open or reload Instagram in a normal top-level browser tab.

[Install / open the userscript source](./efem360-Instagram-Block-Story-Seen-Status.js)

## Supported Pages and Runtime

| Metadata | Value |
|---|---|
| Website matches | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Version | `1.0.0` |
| Execution timing | `document-start` |
| Required grant | `unsafeWindow` |
| Frame behavior | `@noframes` |
| External libraries | None declared |
| External network service | None used by this script |

The early execution timing is intended to install the wrappers before the page begins issuing the relevant requests. Actual ordering still depends on the browser and userscript manager execution environment.

## Permissions and Page Context

The script uses `unsafeWindow` to access the page's own `fetch` and `XMLHttpRequest` implementations rather than modifying only the isolated userscript sandbox.

This is necessary for the selected interception strategy. It also means the script modifies shared page-context methods while it is active on matching Instagram pages.

No additional Tampermonkey storage, clipboard, download, or cross-origin request grants are declared.

## Privacy and Data Handling

- The script does not collect or store Instagram account information.
- It does not send data to a project-owned server.
- It does not load a remote JavaScript library.
- It does not create a separate analytics or telemetry connection.
- It inspects only the request body passed to the wrapped methods for the purpose of matching the listed mutation names.
- Non-matching requests are passed to the original browser method.

These statements describe this userscript's implementation. They do not describe Instagram's own collection, storage, or processing of account and activity data.

## Limitations and Compatibility

The implementation has important boundaries:

1. **Known identifiers only:** Mutation names outside the three configured strings are not matched.
2. **String bodies only:** Non-string bodies are ignored.
3. **Fetch Request bodies:** A body carried inside a `Request` object is not read by the current implementation.
4. **Website changes:** Instagram may rename mutations, change payload structure, or use another request path.
5. **Synthetic fetch result:** The client receives a locally generated successful response. This does not prove that the server accepted or rejected a story-view event.
6. **Server-side behavior:** The script cannot control events already processed by Instagram or behavior enforced on the server.
7. **Runtime differences:** Page-context injection and API wrapping can behave differently between browsers and userscript managers.

The script therefore provides a best-effort interception for the request forms it currently recognizes.

<a id="guide-troubleshooting"></a>

## Troubleshooting

**The script does not appear to work**

- Confirm that the userscript is enabled.
- Confirm that the current address matches one of the declared Instagram domains.
- Confirm that the script is running in a top-level page rather than an embedded frame.
- Check whether Instagram has changed its mutation names or request format.

**Other Instagram functions behave unexpectedly**

- Temporarily disable the userscript and reload the page.
- Check for another extension or userscript that also wraps `fetch` or XHR.
- Test with only this userscript enabled before attributing a conflict to Instagram.

**The mutation is not intercepted**

The current matcher requires a string body containing one of the exact identifiers. Requests using another identifier or a different transport format are outside the current scope.

## Development and Maintenance

When changing this script:

1. Preserve the narrow mutation allowlist unless new request behavior has been verified.
2. Do not claim that a mutation is blocked based only on a matching name in an unrelated payload.
3. Keep the XHR and fetch paths documented separately.
4. Re-check the behavior when Instagram changes its web client.
5. Update this document whenever the mutation list, matching rules, or synthetic response behavior changes.

## Verification Status

This document describes the current source implementation. It does not claim a live Instagram end-to-end test or guarantee that every story-view reporting path is intercepted.

Static source review and live browser verification are separate activities. A successful script load alone does not establish that Instagram's current story-view implementation uses one of the matched request bodies.

## Version History

| Version | Notes |
|---|---|
| 1.0.0 | Initial documented implementation with three mutation identifiers and fetch/XHR interception. |

## License and Attribution

The project is maintained by **Kemal Kalender (efem360)**. Refer to the repository's license and the userscript's metadata for the applicable distribution terms.

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Instagram Hikaye Görüldü Bilgisini Engelle` |
| Version | `1.0.0` |
| Matched URLs | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-start` |
| Grants | `unsafeWindow` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | `@noframes` |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Block_Story_Seen_Status` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Block_Story_Seen_Status/efem360-Instagram-Block-Story-Seen-Status.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Block_Story_Seen_Status/efem360-Instagram-Block-Story-Seen-Status.js` |

### Browser APIs Used in the Source

- `XMLHttpRequest`
- `unsafeWindow`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

### DOM Integration Points

No fixed DOM selector was found as a source string.

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

No additional `@connect` permission is declared. This alone does not make a claim about ordinary requests to the page's own origin.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.

## Project Links

- [Userscript source](./efem360-Instagram-Block-Story-Seen-Status.js)
- [efem360 GitHub profile](https://github.com/efem360)
- [Tampermonkey-Scripts repository](https://github.com/efem360/Tampermonkey-Scripts)
- [Issue tracker](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Small Improvements. Better Experiences.**

</div>
