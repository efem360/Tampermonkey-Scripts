# Security Policy

## Scope

This repository contains multiple independent userscripts intended for different websites and online services. They may be used with different userscript managers, depending on each script's API and compatibility requirements. A security report should identify the affected script or project, its version, and the relevant file path whenever possible.

Security issues may include, but are not limited to:

- Exposure or unintended transmission of credentials, session data, tokens, or private page content.
- Unsafe handling of privileged userscript-manager APIs.
- Unnecessary or overly broad `@grant`, `@connect`, `@match`, or `@require` permissions.
- Untrusted or compromised remote scripts, libraries, or update sources.
- Injection vulnerabilities, unsafe DOM handling, or execution of untrusted content.
- Unexpected network requests or data collection.
- Update or download URLs that could cause users to install unintended code.

## Supported versions

There is no single version shared by every project in this repository. Each userscript has its own version and maintenance status.

When reporting an issue, include the affected script's `@version` and the repository path. Do not assume that a fix for one userscript applies to other scripts.

## Reporting a vulnerability

**Do not publish an unpatched vulnerability, exploit instructions, credentials, session cookies, tokens, or private user data in a public issue or pull request.**

Use GitHub's private vulnerability reporting feature for this repository if it is enabled. Otherwise, contact the repository maintainer privately through the contact method available on the maintainer's GitHub profile.

Include, where possible:

- The affected script name, file path, and version.
- The browser and userscript manager versions.
- A concise description of the security impact.
- Reproduction steps or a minimal proof of concept that does not expose real user data.
- Relevant logs or screenshots with secrets and personal information removed.
- Any known mitigation.

Do not attach live credentials, browser profiles, cookies, or unredacted private data.

## What to expect

The maintainer will review the report and may request additional technical details. A fix, disclosure schedule, or response time is not guaranteed. Please allow the maintainer a reasonable opportunity to investigate before making vulnerability details public.

If a report is not a security issue, it may be redirected to the normal issue process.

## Safe disclosure

Coordinate public disclosure with the maintainer where practical. Do not use a vulnerability to access, modify, or disclose another person's data, and do not perform destructive testing against users or third-party services.

## Related documents

- [Contributing](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Repository README](./README.md)
