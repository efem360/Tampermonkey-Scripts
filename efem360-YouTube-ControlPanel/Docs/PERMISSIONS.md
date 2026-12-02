# Permissions, Network Access and Privacy

## Purpose
This document explains how to audit Tampermonkey metadata and runtime access. It is a review guide, not a substitute for checking the current userscript header and actual runtime network requests.

## Metadata fields
- **@grant:** Tampermonkey APIs made available to the script. Examples in this project include storage, style injection, menu commands, notifications, XMLHttpRequest and value-change listeners. `unsafeWindow` grants access to the page's window context and should be treated as privileged.
- **@connect:** Hosts the script is allowed to contact through privileged request APIs. Each host should have a documented feature-level reason.
- **@require:** External JavaScript loaded before the userscript. This is executable supply-chain dependency; verify origin, version, integrity/change process and necessity.
- **@match / @exclude:** Pages where the script may run or must not run. Use the narrowest practical patterns.
- **@run-at:** Injection timing. Earlier execution increases the time the script can affect page behavior and may increase compatibility risk.
- **@updateURL / @downloadURL / @homepageURL / @supportURL:** Update, installation, project and support destinations. Verify after every rename or directory move.

## Known project-level permission notes
The 2.3.0 root documentation records Tampermonkey APIs for storage, styles, menu commands, notifications, XMLHttpRequest, `unsafeWindow` and value-change listeners. Network permissions include Return YouTube Dislike and GitHub Gist endpoints used by the subscriber highlighter. Exact per-module usage must be verified against the current source before release.

The standalone User Blocker source is documented as loading an external GM4 polyfill. The standalone Age Restriction Bypass source is documented as using alternate proxy endpoints. Neither is integrated into 2.3.0. These dependencies require separate review.

## Required audit table
Maintain one row per module/script with:
| Script / module | @match | @grant | @connect | @require | Runtime destinations | Data sent | Reviewed |
|---|---|---|---|---|---|---|---|
| Populate from current source | Not audited here | Not audited here | Not audited here | Not audited here | Not audited here | Not audited here | NO |

Do not infer runtime network behavior from metadata alone. Inspect fetch, XMLHttpRequest, WebSocket, beacon, dynamically inserted scripts and page-world hooks.

## Privacy review checklist
- Is each permission necessary and least-privilege?
- Is each destination expected, controlled and documented?
- Is user/account/video data transmitted? If so, what exact fields and why?
- Are requests authenticated or do they carry cookies?
- Are remote scripts pinned and reviewed?
- Does disabling a module remove its hooks and listeners?
- Are logs free of tokens, cookies and personal data?
- Are failure and timeout paths safe?

## Release rule
Any new grant, connect host, remote dependency or proxy endpoint requires source review, documentation update and an explicit changelog entry.
