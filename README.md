<div align="center">

# ✦ efem360 Userscripts

**A collection of independent userscripts for the websites and tools you use.**

[![Userscripts](https://img.shields.io/badge/Userscripts-Independent%20Projects-0F766E?style=for-the-badge)](#platform-directories)
[![Platforms](https://img.shields.io/badge/Platforms-Multiple-2563EB?style=for-the-badge)](#platform-directories)
[![License](https://img.shields.io/badge/License-GPL--3.0-7C3AED?style=for-the-badge)](./LICENSE)
[![Türkçe](https://img.shields.io/badge/Language-Türkçe-E30A17?style=for-the-badge)](./README.TR.md)

[![Browse YouTube](https://img.shields.io/badge/YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](./YouTube/README.md)
[![Browse Google](https://img.shields.io/badge/Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](./Google/README.md)
[![Browse LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](./LinkedIn/README.md)
[![Browse Instagram](https://img.shields.io/badge/Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](./Instagram/README.md)
[![Browse WhatsApp](https://img.shields.io/badge/WhatsApp-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white)](./WhatsApp/README.md)

[![Installation](https://img.shields.io/badge/Installation-0F766E?style=for-the-badge)](#finding-and-installing-a-script)
[![Compatible Managers](https://img.shields.io/badge/Compatible%20Managers-Multiple-2563EB?style=for-the-badge)](#which-userscript-managers-are-supported)
[![Repository Structure](https://img.shields.io/badge/Structure-2563EB?style=for-the-badge)](#repository-structure)
[![Contributing](https://img.shields.io/badge/Contributing-6D28D9?style=for-the-badge)](./CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Code%20of%20Conduct-6D28D9?style=for-the-badge)](./CODE_OF_CONDUCT.md)
[![Security](https://img.shields.io/badge/Security-DC2626?style=for-the-badge)](./SECURITY.md)

[![Report a Bug](https://img.shields.io/badge/Report%20a%20Bug-475569?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md)
[![Request a Feature](https://img.shields.io/badge/Feature%20Request-475569?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md)

</div>

---

This repository is a collection of **independent userscripts developed by efem360**. The scripts target different websites and online services, and can be used with compatible userscript managers. It is not a single application: each project is maintained independently and targets its own website or online service, including YouTube, Google, LinkedIn, Instagram, and WhatsApp.


## Repository structure

Each platform has its own top-level directory. Within a platform directory, each independent script or project is kept in a separate folder whenever practical. This keeps source code, documentation, version history, and project-specific files organized independently.

```text
Tampermonkey-Scripts/
├── YouTube/
│   ├── efem360-YouTube-ControlPanel/
│   ├── efem360_YouTube_Premium_Logo/
│   ├── efem360_YouTube_User_Blocker/
│   ├── ... other independent YouTube scripts
│   └── ...
├── Google/
│   ├── efem360-Google-ControlPanel/
│   ├── Gmail-DateTime-Formatter/
│   ├── Google-Images-Quick-View-Button/
│   └── Search-Gmail-History/
├── LinkedIn/
│   └── LinkedIn-External-Viewer/
├── Instagram/
│   └── ... independent Instagram userscripts
└── WhatsApp/
    ├── efem360_Message_Unsaved_Contacts/
    └── efem360_Translation_Center/
```

The directory tree will grow as new scripts and projects are added. A platform folder with no project yet is reserved for future work.

### Platform directories

| Platform | Contents |
|---|---|
| [YouTube](./YouTube/README.md) | Independent YouTube userscripts and the YouTube Control Panel project |
| [Google](./Google/README.md) | Scripts for Google Search, Gmail, and other Google services |
| [LinkedIn](./LinkedIn/README.md) | Independent userscripts that operate on LinkedIn |
| [Instagram](./Instagram/README.md) | Independent Instagram userscripts |
| [WhatsApp](./WhatsApp/README.md) | Independent userscripts for WhatsApp Web |

## Finding and installing a script

1. Open the relevant platform directory using one of the links above.
2. Open the folder for the script or project you want to use.
3. Read `efem360.readme.md` (English) or `efem360.readme.tr.md` (Turkish) for features, requirements, and installation notes.
4. Open the `.js` or `.user.js` file you want to install and select **Raw** on GitHub.
5. Your installed, compatible userscript manager should offer to install it. Review the script details and requested permissions before selecting **Install**.

**General requirement:** A compatible browser and a userscript manager that supports the APIs used by the selected script. Target websites, permissions, browser support, and manager compatibility vary by project. Before installing, review the project's documentation and metadata such as `@match`, `@grant`, and `@connect` in the userscript header.

## Which userscript managers are supported?

The files in this repository are **userscripts**, not extensions tied to one manager. Depending on the APIs and metadata they use, scripts may run in **Tampermonkey**, **Greasemonkey**, **Violentmonkey**, and other compatible userscript managers. Compatibility is script-specific; no manager should be assumed to support every script without testing.

| Manager | Overview | Compatibility notes |
|---|---|---|
| [Tampermonkey](https://www.tampermonkey.net/) | A userscript manager available for several major browsers. | Compatibility depends on the APIs used by each script. |
| [Greasemonkey](https://www.greasespot.net/) | A userscript manager developed for Firefox. | Greasemonkey 4 changed API names and execution behavior. It uses APIs such as `GM.getValue()`, `GM.setValue()`, and `GM.xmlHttpRequest()` instead of legacy calls such as `GM_getValue`, `GM_setValue`, and `GM_xmlhttpRequest`. Scripts relying on older APIs may need adaptation. |
| [Violentmonkey](https://violentmonkey.github.io/) | An open-source manager for Firefox, Chrome, and other browsers supporting WebExtensions. | Provides compatibility with commonly used userscript APIs. Exact API availability and execution behavior depend on the manager version and the individual script. |

### Installation

Install the manager compatible with your browser only from its official store or developer website:

- **Tampermonkey:** [Official website](https://www.tampermonkey.net/)
- **Greasemonkey:** [Official website](https://www.greasespot.net/)
- **Violentmonkey:** [Official website and installation links](https://violentmonkey.github.io/)

After installing a manager, follow the GitHub Raw steps in [Finding and installing a script](#finding-and-installing-a-script). The raw script link should be handled by the compatible userscript manager configured in your browser.

### Technical differences that affect compatibility

Although these managers serve the same basic purpose, their APIs and script-injection behavior can differ:

- **GM APIs:** Legacy calls such as `GM_getValue`, `GM_setValue`, and `GM_xmlhttpRequest` do not have exactly the same names or return behavior as Greasemonkey 4 APIs such as `GM.getValue()`, `GM.setValue()`, and `GM.xmlHttpRequest()`. The newer APIs are generally asynchronous and return a `Promise`.
- **Page context and `unsafeWindow`:** Scripts that access page JavaScript variables, functions, or internal objects may depend on the manager's injection and sandbox model. Such scripts can behave differently across managers.
- **Permissions and metadata:** Support and interpretation of fields such as `@grant`, `@connect`, `@require`, `@resource`, `@run-at`, and `@match` can vary by manager.
- **Browser and website changes:** Browser versions, extension restrictions, and changes to the target website can also affect execution.

### Compatibility status of this repository

There is no repository-wide compatibility guarantee. Each userscript has its own APIs, permissions, execution requirements, and maintenance status. A script may work in more than one manager, but successful installation alone does not prove that every feature works correctly. Unless a project's own documentation explicitly lists tested managers and versions, treat compatibility as unverified. If a problem occurs, check the project's README, the script's `@grant` and other metadata fields, and errors in the browser console.

Do not enable the same script in multiple userscript managers at the same time. Otherwise, it may run twice on the same page and cause duplicate interface elements, event listeners, or automation conflicts.

## Updates

Compatible userscript managers can check for updates using the update URL declared in a script's metadata. Update behavior and metadata support may differ between managers and projects. Follow the project's README and inspect its `@updateURL` and `@downloadURL` fields.

## Adding a new project

When adding a userscript:

- Place it under the directory for its target platform.
- Keep each independent script in its own project folder.
- Store its source file and project-specific documentation, license, and changelog alongside it.
- Do not group unrelated scripts into one project folder; keep files together only when they are genuinely parts of the same project.
- A directory-organization change alone should not alter an existing script's behavior or metadata.

## License

See the repository-level [LICENSE](./LICENSE). If a project includes its own license, follow that project's terms as well. Preserve the original license and attribution for third-party scripts.
