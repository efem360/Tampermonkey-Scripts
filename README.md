<div align="center">

# ✦ efem360 Tampermonkey Scripts

**A collection of independent userscripts for the websites and tools you use.**

[![Userscripts](https://img.shields.io/badge/Userscripts-Independent%20Projects-0F766E?style=for-the-badge)](#platform-directories)
[![Platforms](https://img.shields.io/badge/Platforms-Multiple-2563EB?style=for-the-badge)](#platform-directories)
[![License](https://img.shields.io/badge/License-GPL--3.0--or--project--specific-7C3AED?style=for-the-badge)](./LICENSE)

[![Browse YouTube](https://img.shields.io/badge/YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](./YouTube/)
[![Browse Google](https://img.shields.io/badge/Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](./Google/)
[![Browse LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](./LinkedIn/)
[![Browse Instagram](https://img.shields.io/badge/Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](./Instagram/)
[![Browse WhatsApp](https://img.shields.io/badge/WhatsApp-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white)](./WhatsApp/)

[![Installation](https://img.shields.io/badge/Installation-0F766E?style=for-the-badge)](#finding-and-installing-a-script)
[![Script Managers](https://img.shields.io/badge/Script%20Managers-2563EB?style=for-the-badge)](#which-userscript-managers-are-supported)
[![Repository Structure](https://img.shields.io/badge/Structure-2563EB?style=for-the-badge)](#repository-structure)
[![Contributing](https://img.shields.io/badge/Contributing-6D28D9?style=for-the-badge)](./CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Code%20of%20Conduct-6D28D9?style=for-the-badge)](./CODE_OF_CONDUCT.md)
[![Security](https://img.shields.io/badge/Security-DC2626?style=for-the-badge)](./SECURITY.md)

[![Report a Bug](https://img.shields.io/badge/Report%20a%20Bug-475569?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new)
[![Request a Feature](https://img.shields.io/badge/Feature%20Request-475569?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new)

</div>

---

This repository is the central collection of **Tampermonkey userscripts developed by efem360**. It is not a single application or a showcase for Google Control Panel alone. It organizes independent scripts and projects for platforms such as YouTube, Google, LinkedIn, Instagram, and WhatsApp.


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
| [YouTube](./YouTube/) | Independent YouTube userscripts and the YouTube Control Panel project |
| [Google](./Google/) | Scripts for Google Search, Gmail, and other Google services |
| [LinkedIn](./LinkedIn/) | Independent userscripts that operate on LinkedIn |
| [Instagram](./Instagram/) | Independent Instagram userscripts |
| [WhatsApp](./WhatsApp/) | Independent userscripts for WhatsApp Web |

## Finding and installing a script

1. Open the relevant platform directory using one of the links above.
2. Open the folder for the script or project you want to use.
3. If available, read its `README.md` or `README.TR.md` for features, requirements, and installation notes.
4. Open the `.js` or `.user.js` file you want to install. On GitHub, select **Raw** to open the raw script.
5. If Tampermonkey is installed, the browser should open its userscript installation screen. Review the script details and select **Install**.

**General requirement:** A compatible browser and a supported userscript manager. Supported websites, permissions, and additional requirements vary by script. Before installing, review the project documentation and metadata such as `@match` and `@grant` in the userscript header.

## Which userscript managers are supported?

The files in this repository are **userscripts**. They may also work in managers such as **Greasemonkey** and **Violentmonkey**, not only Tampermonkey. However, this does not mean that every script has been tested in all three managers or that every feature is guaranteed to behave identically.

| Manager | Overview | Compatibility notes |
|---|---|---|
| [Tampermonkey](https://www.tampermonkey.net/) | A widely used userscript manager for Chrome, Firefox, Edge, and other supported browsers. | The baseline/reference installation option for this repository. |
| [Greasemonkey](https://www.greasespot.net/) | A userscript manager developed for Firefox. | Greasemonkey 4 changed API names and execution behavior. It uses APIs such as `GM.getValue()`, `GM.setValue()`, and `GM.xmlHttpRequest()` instead of legacy calls such as `GM_getValue`, `GM_setValue`, and `GM_xmlhttpRequest`. Scripts relying on older APIs may need adaptation. |
| [Violentmonkey](https://violentmonkey.github.io/) | An open-source manager for Firefox, Chrome, and various browsers supporting WebExtensions. | Supports most Greasemonkey and Tampermonkey scripts. It provides legacy `GM_*` APIs and, in supported versions, Greasemonkey 4-compatible `GM.*` APIs. Not every API or injection behavior is identical. |

### Installation

Install the manager compatible with your browser only from its official store or developer website:

- **Tampermonkey:** [Official website](https://www.tampermonkey.net/)
- **Greasemonkey:** [Official website](https://www.greasespot.net/)
- **Violentmonkey:** [Official website and installation links](https://violentmonkey.github.io/)

After installing a manager, follow the GitHub Raw steps in [Finding and installing a script](#finding-and-installing-a-script). The raw script link should open the installation screen of the compatible userscript manager you have installed.

### Technical differences that affect compatibility

Although these managers serve the same basic purpose, their APIs and script-injection behavior can differ:

- **GM APIs:** Legacy calls such as `GM_getValue`, `GM_setValue`, and `GM_xmlhttpRequest` do not have exactly the same names or return behavior as Greasemonkey 4 APIs such as `GM.getValue()`, `GM.setValue()`, and `GM.xmlHttpRequest()`. The newer APIs are generally asynchronous and return a `Promise`.
- **Page context and `unsafeWindow`:** Scripts that access page JavaScript variables, functions, or internal objects may depend on the manager's injection and sandbox model. Such scripts can behave differently across managers.
- **Permissions and metadata:** Support and interpretation of fields such as `@grant`, `@connect`, `@require`, `@resource`, `@run-at`, and `@match` can vary by manager.
- **Browser and website changes:** Browser versions, extension restrictions, and changes to the target website can also affect execution.

### Compatibility status of this repository

The scripts in this repository have not been individually verified in Greasemonkey and Violentmonkey. Tampermonkey is therefore the safest starting point. You can try the other managers, but successful installation alone does not prove that every feature works correctly. If a problem occurs, check the project's README, the script's `@grant` and other metadata fields, and errors in the browser console.

Do not enable the same script in multiple userscript managers at the same time. Otherwise, it may run twice on the same page and cause duplicate interface elements, event listeners, or automation conflicts.

## Updates

Tampermonkey can check for updates using the update URL declared in a script's metadata. The update mechanism and URL may differ between projects. Follow the project's README and inspect its `@updateURL` and `@downloadURL` metadata fields.

## Adding a new project

When adding a userscript:

- Place it under the directory for its target platform.
- Keep each independent script in its own project folder.
- Store its source file and project-specific documentation, license, and changelog alongside it.
- Do not group unrelated scripts into one project folder; keep files together only when they are genuinely parts of the same project.
- A directory-organization change alone should not alter an existing script's behavior or metadata.

## License

See the repository-level [LICENSE](./LICENSE). If a project includes its own license, follow that project's terms as well. Preserve the original license and attribution for third-party scripts.
