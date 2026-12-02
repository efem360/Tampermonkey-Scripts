# Security Policy

This document explains how to report security issues affecting this userscript project.

## Scope
Security reports may concern:
- Unexpected collection, exposure or transmission of browsing/account data.
- Unsafe external requests, proxy endpoints, remote code or @require dependencies.
- Tampermonkey permission misuse or overly broad @connect access.
- Injection vulnerabilities, unsafe HTML handling or script execution paths.
- Storage leakage, cross-site data exposure or unintended privileged API use.
- Supply-chain compromise of source files or update URLs.

## Reporting
Please do not publish exploitable details in a public issue before the maintainer has had a reasonable opportunity to assess them. Use GitHub's private vulnerability reporting feature for this repository if it is enabled. If it is unavailable, contact the maintainer through the contact method listed on the GitHub profile and provide:
- A concise description and affected file/version.
- Reproduction steps and impact.
- Relevant URLs, network destinations or permissions.
- A proof of concept that does not expose real account credentials or private user data.
- Suggested mitigation, if known.

Do not send passwords, session cookies, authentication tokens or private account exports.

## Project security practices
- Review @grant, @connect, @require and remote endpoints before release.
- Prefer pinned, reviewed dependencies; avoid downloading executable code dynamically.
- Minimize privileges and transmitted data.
- Do not include secrets or personal data in logs, issues, commits or test fixtures.
- Verify update/download URLs and review changes before publishing.
- Record security fixes in both changelog files.

## Disclosure and response
The maintainer should acknowledge a report, reproduce and assess it, determine affected versions, prepare a fix or mitigation, and document the resolution. No response-time guarantee is made by this file.
