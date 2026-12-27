# efem360 Tampermonkey Scripts

This repository is the central collection of **Tampermonkey userscripts developed by efem360**. It is not a single application or a showcase for Google Control Panel alone. It organizes independent scripts and projects for platforms such as YouTube, Google, LinkedIn, and Instagram.

## Repository structure

Each platform has its own top-level directory. Within a platform directory, each independent script or project is kept in a separate folder whenever practical. This keeps source code, documentation, version history, and project-specific files organized independently.

```text
Tampermonkey-Scripts/
├── YouTube/
│   ├── efem360-YouTube-ControlPanel/
│   ├── efem360 YouTube Premium Logo/
│   ├── efem360 YouTube Kullanıcı Engelleyici/
│   ├── ... other independent YouTube scripts
│   └── ...
├── Google/
│   ├── efem360-Google-ControlPanel/
│   ├── Gmail-DateTime-Formatter/
│   ├── Google-Images-Quick-View-Button/
│   └── Search-Gmail-History/
├── LinkedIn/
│   └── Linkedin-Externa-Viewer/
└── Instagram/
    └── (ready for new projects)
```

The directory tree will grow as new scripts and projects are added. A platform folder with no project yet is reserved for future work.

### Platform directories

| Platform | Contents |
|---|---|
| [YouTube](./YouTube/) | Independent YouTube userscripts and the YouTube Control Panel project |
| [Google](./Google/) | Scripts for Google Search, Gmail, and other Google services |
| [LinkedIn](./LinkedIn/) | Independent userscripts that operate on LinkedIn |
| [Instagram](./Instagram/) | Reserved for Instagram userscripts and future projects |

## Finding and installing a script

1. Open the relevant platform directory using one of the links above.
2. Open the folder for the script or project you want to use.
3. If available, read its `README.md` or `README.TR.md` for features, requirements, and installation notes.
4. Open the `.js` or `.user.js` file you want to install. On GitHub, select **Raw** to open the raw script.
5. If Tampermonkey is installed, the browser should open its userscript installation screen. Review the script details and select **Install**.

**General requirement:** A compatible browser and the Tampermonkey extension. Supported websites, permissions, and additional requirements vary by script. Before installing, review the project documentation and metadata such as `@match` and `@grant` in the userscript header.

[Official Tampermonkey website](https://www.tampermonkey.net/)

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
