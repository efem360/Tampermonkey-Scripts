# ✦ Google Images Quick Viewer

**Open an original image in a separate tab in one click.** A lightweight, free, open-source userscript by Kemal Kalender (efem360).

**Version 1.1.1 · GPL-3.0-only · No privileged userscript permissions**

[Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js) · [Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Google-Images-Quick-View-Button/efem360.readme.tr.md) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues)

## 🔎 What it does

On supported Google Images search pages, press **F1** to scan recognized results. A compact camera button appears on eligible result containers. Click the button to open the original image URL in a new tab.

- **F1 shortcut:** Scan current image results; press F1 again after more results load.
- **One-click viewing:** Open a valid HTTP or HTTPS original image URL, not the Google preview.
- **Compact interface:** Camera button with hover styling and a temporary in-page scan message.
- **Duplicate prevention:** Already processed links are skipped.
- **Safer links:** Malformed and unsupported URLs, embedded credentials and Google static image hosts are ignored. New tabs use `noopener,noreferrer`.

The script does not download images, bypass hosting restrictions or open images automatically.

## 🚀 Installation and use

1. Install a compatible userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js); review the version, site matches and permissions in the manager.
3. Open [Google Images](https://www.google.com/imghp) or its Turkish equivalent.
4. Search for an image, press **F1**, then select a camera button on a recognized result.

| Supported pages | Details |
|---|---|
| Google domains | `google.com`, `www.google.com`, `google.com.tr`, `www.google.com.tr` over HTTPS |
| Search modes | `/search` with `tbm=isch` or `udm=2` |
| Userscript metadata | `@grant none`, `document-idle` |

Google's markup can change. Some images do not expose an `imgurl` link or a recognized container; they will not receive a button. Browser popup policies may also prevent opening a tab.

## 🔐 Privacy and permissions

All result scanning and button creation happen locally in the page. There is no analytics, account system, external API or background download. The browser makes a normal request to the selected image host only when you click its camera button. The script does not need to read the image contents.

## 🧪 Verification and maintenance

Version 1.1.1 passed a controlled JavaScript syntax and DOM smoke test: F1 scans, duplicate prevention, valid HTTP(S) opening, unsafe/malformed URL rejection, opener isolation, no privileged notification API error and image-search route checks. This is not a new live Google Images or cross-manager test.

| Version | Changes |
|---|---|
| 1.1.1 | Safer URL parsing and tab opening, local scan feedback, supported match patterns, no development-branch automatic update URL. |
| 1.1 | Previous F1-triggered quick viewer release. |
| 1.0 | Initial quick-view button implementation. |

For a current issue, include browser and userscript-manager versions, Google domain and search mode, steps to reproduce and expected/actual behavior. Avoid sharing private URLs or personal information.

## 📄 License

Copyright © 2026 Kemal Kalender (efem360). Original project code is licensed under [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE). Third-party rights remain with their respective holders. This project is not affiliated with Google.

[GitHub project](https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/Google/Google-Images-Quick-View-Button) · [Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)
