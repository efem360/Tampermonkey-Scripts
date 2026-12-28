<div align="center">

<h1><img src="./assets/efem360-userscripts.webp" width="1200" alt="efem360 Userscripts"></h1>

**Independent browser userscripts for YouTube, Google, Instagram, WhatsApp and LinkedIn.**

[Explore platforms](#platforms) · [Install a script](#install) · [Contribute and get help](#contribute) · **[Türkçe](./README.TR.md)**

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
<a href="./YouTube/README.md"><img src="https://img.shields.io/badge/YouTube-B91C1C?style=for-the-badge&amp;logo=youtube&amp;logoColor=white" alt="YouTube project tree"></a>
<p>Playback, layout, subscriptions and YouTube Music tools.</p>
</td>
<td width="50%" valign="top">
<a href="./Google/README.md"><img src="https://img.shields.io/badge/Google-1D4ED8?style=for-the-badge&amp;logo=google&amp;logoColor=white" alt="Google project tree"></a>
<p>Shortcuts for Google Search, Images and Gmail.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./Instagram/README.md"><img src="https://img.shields.io/badge/Instagram-A21CAF?style=for-the-badge&amp;logo=instagram&amp;logoColor=white" alt="Instagram project tree"></a>
<p>Feed layout, video controls and media tools.</p>
</td>
<td width="50%" valign="top">
<a href="./WhatsApp/README.md"><img src="https://img.shields.io/badge/WhatsApp-047857?style=for-the-badge&amp;logo=whatsapp&amp;logoColor=white" alt="WhatsApp project tree"></a>
<p>Per-chat translation and chats from phone numbers.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="./LinkedIn/README.md"><img src="https://img.shields.io/badge/LinkedIn-075985?style=for-the-badge&amp;logo=linkedin&amp;logoColor=white" alt="LinkedIn project tree"></a>
<p>A browser userscript for public-profile display.</p>
</td>
</tr>
</tbody>
</table>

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

- [Report a bug](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md) or [request a feature](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md).
- For a new script, group the JavaScript file and its two guides in its own folder under the target platform. [Contribution guide](./CONTRIBUTING.md)
- See the [Code of Conduct](./CODE_OF_CONDUCT.md) for participation standards and [Security](./SECURITY.md) for vulnerability reporting.

### License

Review the repository license alongside any script-specific terms and third-party attributions. [Repository license](./LICENSE)
