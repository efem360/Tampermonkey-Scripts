# Contributing

Thank you for considering a contribution to **efem360 Userscripts**.

This repository is a maintained collection of independent userscripts intended for use across different websites and online services. Scripts are not inherently tied to Tampermonkey; compatibility with Tampermonkey, Greasemonkey, Violentmonkey, or another manager depends on each script's APIs, metadata, and tested behavior. It is not one application with a single runtime, release cycle, or shared feature set. A contribution should therefore be scoped to the specific script or project it changes.

## 1. Choose the correct project

Before making changes:

1. Browse the relevant platform directory, such as `YouTube/`, `Google/`, `LinkedIn/`, `Instagram/`, or `WhatsApp/`.
2. Identify the folder belonging to the exact userscript or project.
3. Read that folder's README, changelog, and other project documentation when available.
4. Check existing issues and pull requests for related work.
5. Confirm whether the script is maintained here as a standalone userscript or is also used by another project.

Do not assume that scripts targeting the same website are parts of one application. Keep unrelated scripts independent.

## 2. Repository organization

Use the following structure for new work:

```text
Tampermonkey-Scripts/
├── Platform/
│   └── Script-or-Project/
│       ├── script-name.user.js
│       ├── efem360.readme.md
│       ├── efem360.readme.tr.md
│       ├── CHANGELOG.md       # when version history is useful
│       └── LICENSE            # when the project has separate license terms
└── ...
```

- Place each script under its target platform.
- Give each independent script its own folder when practical.
- Keep files together only when they belong to the same project.
- Use clear, consistent English names for repository paths and filenames.
- Do not rename or relocate existing files as an incidental part of an unrelated feature change.
- Keep project-specific documentation beside the script it describes.

A directory or filename change must be reflected in every affected link and userscript metadata URL.

## 3. Preserve independent behavior

A change to one userscript must not unintentionally alter another script.

- Keep the change limited to the target project.
- Do not combine unrelated scripts into a single userscript or shared runtime without an explicit architectural reason.
- Avoid introducing repository-wide dependencies for a feature used by only one script.
- Do not remove existing settings, commands, grants, matches, storage keys, or behavior unless the change specifically requires it and the impact is documented.
- If a script is copied into another project, document the relationship and keep the copies' maintenance responsibilities clear.
- If a script is also consumed by another repository or extension, identify those consumers before changing interfaces or behavior.

## 4. Userscript metadata

Preserve and validate the userscript header. Pay particular attention to:

- `@name`, `@namespace`, `@version`, and `@description`
- `@match` and `@exclude`
- `@grant`, `@connect`, `@require`, and `@resource`
- `@run-at`
- `@homepageURL`, `@supportURL`, `@updateURL`, and `@downloadURL`

Use the correct repository path in URLs. For files hosted in this repository, update links when a file is moved or renamed. Do not add broad matches, extra permissions, remote dependencies, or network hosts unless the script needs them.

Keep the script's existing language and localization conventions. Do not translate internal code, comments, or user-facing strings as an unrelated cleanup.

## 5. Security and privacy

Userscripts execute in a browser context and may receive access to page content or privileged userscript-manager APIs. Contributions must use the minimum permissions necessary.

- Never commit passwords, API keys, access tokens, session cookies, or personal data.
- Do not transmit browsing data or page content to an external service without a clear, necessary, and documented purpose.
- Treat remote code, `@require` resources, and external endpoints as security-sensitive dependencies.
- Avoid `eval`, dynamically constructed executable code, and unnecessary injection into page context.
- Explain any new `@grant`, `@connect`, `@require`, or `@resource` entry in the pull request.
- Do not weaken security checks or hide network activity from users.

For suspected vulnerabilities, follow [SECURITY.md](./SECURITY.md) rather than publishing exploit details in a public issue.

## 6. Testing expectations

Test the specific script you changed. Do not imply that testing one script validates the entire repository.

Where applicable, include:

- Browser name and version.
- Userscript manager and version.
- Target website and relevant page or workflow.
- Steps to reproduce and expected behavior.
- Results after the change, including any known limitations.
- Console errors or relevant logs with personal data and secrets removed.

At minimum, check that the script parses, its metadata is valid, and the changed workflow behaves as expected on the target site. Test installation and update behavior when metadata URLs or file paths change.

Compatibility with Tampermonkey, Greasemonkey, Violentmonkey, or any other userscript manager must be stated only when it has actually been tested. Do not describe a script as universally compatible based only on successful installation. API names, asynchronous behavior, sandboxing, permissions, and injection models can differ between managers and versions.

## 7. Pull request process

1. Fork the repository and create a focused branch.
2. Make changes only to the relevant script and its associated documentation, unless broader changes are necessary.
3. Keep commits understandable and avoid unrelated formatting or renaming.
4. Test the affected script and record the environment and results.
5. Open a pull request against `main`.
6. Describe the problem, the proposed change, affected files, permissions or metadata changes, and testing performed.
7. Link related issues and mention any known limitations or follow-up work.

A useful pull request description answers:

- Which userscript or project is affected?
- What problem does the change solve?
- What behavior changes for users?
- Were permissions, network access, metadata URLs, or dependencies changed?
- What was tested, and what was not tested?

## 8. Issues and feature requests

When reporting a bug, use the relevant script's name and include reproducible steps. Report one distinct problem per issue where practical.

For feature requests, explain the user problem and desired behavior rather than prescribing an implementation only. A request for one userscript should not automatically imply a change to every script on the same platform.

Do not post security vulnerabilities, private data, credentials, or session information in public issues.

## 9. Third-party code, attribution, and licensing

This repository may contain independent projects with different histories and third-party sources.

- Preserve copyright notices, author attribution, and license terms.
- Do not remove or rewrite attribution to make third-party work appear to be original work.
- Before importing or adapting code, verify that its license permits the intended use and distribution.
- Document significant third-party sources and modifications in the relevant project.
- The repository-level [GPL-3.0 license](./LICENSE) applies as stated in that license; a project-specific license or third-party license may impose additional terms.

If the origin or license of code cannot be established, do not submit it as an ordinary contribution until that is resolved.

## 10. Review and acceptance

A pull request may be revised, declined, or kept open if its scope, safety, licensing, compatibility, or testing is unclear. Passing a syntax check does not establish that a userscript works correctly on a live website.

The goal is to keep each script understandable, independently maintainable, and safe to install.

## Related documents

- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Security Policy](./SECURITY.md)
- [Repository README](./README.md)
