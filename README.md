<div align="center">

<h1><img src="./assets/efem360-userscripts.webp" width="1200" alt="efem360 Userscripts"></h1>

**Independent browser userscripts for YouTube, Google, Instagram, WhatsApp and LinkedIn.**

[![Explore platforms](https://img.shields.io/badge/Explore%20platforms-1D4ED8?style=for-the-badge)](#platforms)
[![Installation guide](https://img.shields.io/badge/Installation%20guide-047857?style=for-the-badge)](#install)
[![Guide shortcuts](https://img.shields.io/badge/Guide%20shortcuts-075985?style=for-the-badge)](#guide-shortcuts)
[![Report a bug](https://img.shields.io/badge/Report%20a%20bug-9F1239?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md)
[![Türkçe](https://img.shields.io/badge/T%C3%BCrk%C3%A7e-4C1D95?style=for-the-badge)](./README.TR.md)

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
