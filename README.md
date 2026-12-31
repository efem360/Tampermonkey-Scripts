<div align="center">

<img src="./docs/assets/readme/hero.en.svg" width="1040" alt="efem360 Tampermonkey Scripts — Independent tools for your browser.">

# efem360 Tampermonkey Scripts

[![English](./docs/assets/readme/lang-en.svg)](./README.md) [![Türkçe](./docs/assets/readme/lang-tr.svg)](./README.TR.md)

### Independent tools for your browser.

**Independent scripts · Platforms · Local tools**

[![Greasy Fork 50 Scripts](https://img.shields.io/badge/Greasy%20Fork-50%20Scripts-670000?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://greasyfork.org/tr/users/929592-efem360)
[![Tampermonkey Manager](https://img.shields.io/badge/Tampermonkey-Manager-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![Violentmonkey Manager](https://img.shields.io/badge/Violentmonkey-Manager-1D4ED8?style=for-the-badge)](https://violentmonkey.github.io/)
[![Greasemonkey Manager](https://img.shields.io/badge/Greasemonkey-Manager-B45309?style=for-the-badge)](https://www.greasespot.net/)
[![License GPL--3.0](https://img.shields.io/badge/License-GPL--3.0-7C3AED?style=for-the-badge&logo=gnu&logoColor=white)](./LICENSE)

[![Greasy Fork](./docs/assets/readme/nav-distribution.en.svg)](https://greasyfork.org/tr/users/929592-efem360) [![Script catalogue](./docs/assets/readme/nav-source.en.svg)](./.github/greasyfork/registry.json) [![Features](./docs/assets/readme/nav-features.en.svg)](#platforms) [![Help](./docs/assets/readme/nav-help.en.svg)](#contribute)

[![Installation](./docs/assets/readme/nav-installation.en.svg)](#install) [![Guide shortcuts](./docs/assets/readme/nav-guides.en.svg)](#guide-shortcuts) [![Security](./docs/assets/readme/nav-security.en.svg)](./SECURITY.md) [![Developer library](./docs/assets/readme/nav-library.en.svg)](#guide-shortcuts)


[![Report a bug](./docs/assets/readme/nav-bug.en.svg)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?title=%5BBug%5D%20) [![Request a feature](./docs/assets/readme/nav-feature.en.svg)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?title=%5BFeature%5D%20) [![Star the project](./docs/assets/readme/nav-star.en.svg)](https://github.com/efem360/Tampermonkey-Scripts)

</div>

---

<a id="platform-directories"></a>
<a id="platform-klasörleri"></a>
<a id="repository-structure"></a>
<a id="depo-yapısı"></a>
<a id="platforms"></a>

## Explore platforms

Each platform tree links to its scripts, guides and JavaScript sources.

<table>
<tbody>
<tr>
<td width="50%" valign="top">
<a href="./YouTube/README.md#project-tree"><img src="./assets/youtube-userscripts.webp" width="420" alt=""><br><strong>YouTube · Project tree</strong></a>
<p>Playback, layout, subscriptions and YouTube Music tools.</p>
</td>
<td width="50%" valign="top">
<a href="./Google/README.md#project-tree"><img src="./assets/google-userscripts.webp" width="420" alt=""><br><strong>Google · Project tree</strong></a>
<p>Shortcuts for Google Search, Images and Gmail.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./Instagram/README.md#project-tree"><img src="./assets/instagram-userscripts.webp" width="420" alt=""><br><strong>Instagram · Project tree</strong></a>
<p>Feed layout, video controls and media tools.</p>
</td>
<td width="50%" valign="top">
<a href="./WhatsApp/README.md#project-tree"><img src="./assets/whatsapp-userscripts.webp" width="420" alt=""><br><strong>WhatsApp · Project tree</strong></a>
<p>Per-chat translation and chats from phone numbers.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="./LinkedIn/README.md#project-tree"><img src="./assets/linkedin-userscripts.webp" width="420" alt=""><br><strong>LinkedIn · Project tree</strong></a>
<p>A browser userscript for public-profile display.</p>
</td>
</tr>
</tbody>
</table>

<a id="guide-shortcuts"></a>

## Go straight to a guide

- **YouTube** · [Playback Speed Control Panel](./YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360.readme.md) · [YouTube Music Control Center](./YouTube/efem360_YouTube_Music_Control_Center/efem360.readme.md)
- **Google** · [Google Control Panel](./Google/efem360-Google-ControlPanel/efem360.readme.md) · [Images Quick Viewer](./Google/Google-Images-Quick-View-Button/efem360.readme.md)
- **Instagram** · [Video Scrub Bar](./Instagram/efem360_Video_Scrub_Bar/efem360.readme.md) · [Media Downloader](./Instagram/efem360_Media_Downloader/efem360.readme.md)
- **WhatsApp** · [Translation Center](./WhatsApp/efem360_Translation_Center/efem360.readme.md) · [Message Unsaved Contacts](./WhatsApp/efem360_Message_Unsaved_Contacts/efem360.readme.md)
- **LinkedIn** · [External Viewer guide](./LinkedIn/LinkedIn-External-Viewer/efem360.readme.md)

---

<a id="finding-and-installing-a-script"></a>
<a id="betikler-nasıl-bulunur-ve-kurulur"></a>
<a id="install"></a>

## Install a script

1. Pick a script from a platform tree. Read <code>efem360.readme.md</code> for English or <code>efem360.readme.tr.md</code> for Turkish.
2. Review the supported pages and requested permissions. The guide’s **Installation file** link opens the raw JavaScript directly. GitHub’s **Raw** button on the source page opens the same file.
3. Confirm installation in your userscript manager and reload a matching page. If the browser displays JavaScript as plain text, use the same address in your manager’s install-from-URL or import option.

<a id="which-userscript-managers-are-supported"></a>
<a id="hangi-kullanıcı-betiği-yöneticileriyle-kullanılabilir"></a>

### Managers and compatibility

[Tampermonkey](https://www.tampermonkey.net/) · [Violentmonkey](https://violentmonkey.github.io/) · [Greasemonkey](https://www.greasespot.net/)

Compatibility depends on the script, browser and manager version. Check the guide’s <code>@match</code>, <code>@grant</code> and <code>@connect</code> entries. Legacy calls such as <code>GM_getValue</code> and <code>GM_xmlhttpRequest</code> can behave differently from asynchronous <code>GM.getValue()</code> and <code>GM.xmlHttpRequest()</code> calls. The injection context also matters for scripts that use <code>unsafeWindow</code>. Enable each script in one manager at a time.

### Updates

Managers that support update checks read <code>@updateURL</code> and <code>@downloadURL</code> from the installed copy. See each project guide for version and installation details.

---

<a id="adding-a-new-project"></a>
<a id="katkı-ve-yeni-proje-düzeni"></a>
<a id="contribute"></a>

## Contribute and get help

[![Contribution guide](https://img.shields.io/badge/Contribution%20guide-4C1D95?style=for-the-badge)](./CONTRIBUTING.md)
[![Request a feature](https://img.shields.io/badge/Request%20a%20feature-075985?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md)
[![Security reporting](https://img.shields.io/badge/Security%20reporting-9F1239?style=for-the-badge)](./SECURITY.md)

- [Report a bug](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md) or [request a feature](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md).
- For a new script, group the JavaScript file and its two guides in its own folder under the target platform. [Contribution guide](./CONTRIBUTING.md)
- See the [Code of Conduct](./CODE_OF_CONDUCT.md) for participation standards and [Security](./SECURITY.md) for vulnerability reporting.

### License

Review the repository license alongside any script-specific terms and third-party attributions. [Repository license](./LICENSE)

**Maintainer:** [Kemal Kalender · efem360](https://github.com/efem360) · [Official portfolio](https://efem360.github.io/)
