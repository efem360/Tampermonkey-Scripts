<div align="center">

<img src="./docs/assets/readme/hero.tr.svg" width="1040" alt="efem360 Tampermonkey Scripts — Tarayıcını kendi ihtiyaçlarına uyarla.">

# efem360 Tampermonkey Scripts

[![English](./docs/assets/readme/lang-en.svg)](./README.md) [![Türkçe](./docs/assets/readme/lang-tr.svg)](./README.TR.md)

### Tarayıcını kendi ihtiyaçlarına uyarla.

**Bağımsız betikler · Platformlar · Yerel araçlar**

[![Greasy Fork 50 Betik](https://img.shields.io/badge/Greasy%20Fork-50%20Betik-670000?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://greasyfork.org/tr/users/929592-efem360)
[![Tampermonkey Yönetici](https://img.shields.io/badge/Tampermonkey-Y%C3%B6netici-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![Violentmonkey Yönetici](https://img.shields.io/badge/Violentmonkey-Y%C3%B6netici-1D4ED8?style=for-the-badge)](https://violentmonkey.github.io/)
[![Greasemonkey Yönetici](https://img.shields.io/badge/Greasemonkey-Y%C3%B6netici-B45309?style=for-the-badge)](https://www.greasespot.net/)
[![License GPL--3.0](https://img.shields.io/badge/License-GPL--3.0-7C3AED?style=for-the-badge&logo=gnu&logoColor=white)](./LICENSE)

[![Greasy Fork](./docs/assets/readme/nav-distribution.tr.svg)](https://greasyfork.org/tr/users/929592-efem360) [![Betik kataloğu](./docs/assets/readme/nav-source.tr.svg)](./.github/greasyfork/registry.json) [![Özellikler](./docs/assets/readme/nav-features.tr.svg)](#platforms) [![Yardım](./docs/assets/readme/nav-help.tr.svg)](#contribute)

[![Kurulum](./docs/assets/readme/nav-installation.tr.svg)](#install) [![Kılavuzlar](./docs/assets/readme/nav-guides.tr.svg)](#guide-shortcuts) [![Güvenlik](./docs/assets/readme/nav-security.tr.svg)](./SECURITY.md) [![Geliştirici kitaplığı](./docs/assets/readme/nav-library.tr.svg)](#guide-shortcuts)


[![Hata bildir](./docs/assets/readme/nav-bug.tr.svg)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?title=%5BBug%5D%20) [![Özellik öner](./docs/assets/readme/nav-feature.tr.svg)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?title=%5BFeature%5D%20) [![Projeye yıldız ver](./docs/assets/readme/nav-star.tr.svg)](https://github.com/efem360/Tampermonkey-Scripts)

</div>

---

<a id="platform-directories"></a>
<a id="platform-klasörleri"></a>
<a id="repository-structure"></a>
<a id="depo-yapısı"></a>
<a id="platforms"></a>

## Platformları keşfet

Her platform ağacında betikleri, kılavuzları ve JavaScript dosyalarını bulabilirsin.

<table>
<tbody>
<tr>
<td width="50%" valign="top">
<a href="./YouTube/README.TR.md#project-tree"><img src="./assets/youtube-userscripts.webp" width="420" alt=""><br><strong>YouTube · Proje ağacı</strong></a>
<p>Oynatma, görünüm, abonelikler ve YouTube Music araçları.</p>
</td>
<td width="50%" valign="top">
<a href="./Google/README.TR.md#project-tree"><img src="./assets/google-userscripts.webp" width="420" alt=""><br><strong>Google · Proje ağacı</strong></a>
<p>Google Arama, Görseller ve Gmail için kısayollar.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./Instagram/README.TR.md#project-tree"><img src="./assets/instagram-userscripts.webp" width="420" alt=""><br><strong>Instagram · Proje ağacı</strong></a>
<p>Akış düzeni, video denetimleri ve medya araçları.</p>
</td>
<td width="50%" valign="top">
<a href="./WhatsApp/README.TR.md#project-tree"><img src="./assets/whatsapp-userscripts.webp" width="420" alt=""><br><strong>WhatsApp · Proje ağacı</strong></a>
<p>Sohbet bazlı çeviri ve numaradan sohbet açma.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="./LinkedIn/README.TR.md#project-tree"><img src="./assets/linkedin-userscripts.webp" width="420" alt=""><br><strong>LinkedIn · Proje ağacı</strong></a>
<p>Herkese açık profil görünümü için tarayıcı betiği.</p>
</td>
</tr>
</tbody>
</table>

<a id="guide-shortcuts"></a>

## Doğrudan kılavuza git

- **YouTube** · [Hız Kontrol Paneli](./YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360.readme.tr.md) · [YouTube Music Kontrol Merkezi](./YouTube/efem360_YouTube_Music_Control_Center/efem360.readme.tr.md)
- **Google** · [Google Kontrol Paneli](./Google/efem360-Google-ControlPanel/efem360.readme.tr.md) · [Görseller Hızlı Görüntüleyici](./Google/Google-Images-Quick-View-Button/efem360.readme.tr.md)
- **Instagram** · [Video Zaman Çubuğu](./Instagram/efem360_Video_Scrub_Bar/efem360.readme.tr.md) · [Medya İndirici](./Instagram/efem360_Media_Downloader/efem360.readme.tr.md)
- **WhatsApp** · [Çeviri Merkezi](./WhatsApp/efem360_Translation_Center/efem360.readme.tr.md) · [Kayıtsız Kişilere Mesaj Gönder](./WhatsApp/efem360_Message_Unsaved_Contacts/efem360.readme.tr.md)
- **LinkedIn** · [External Viewer kılavuzu](./LinkedIn/LinkedIn-External-Viewer/efem360.readme.tr.md)

---

<a id="finding-and-installing-a-script"></a>
<a id="betikler-nasıl-bulunur-ve-kurulur"></a>
<a id="install"></a>

## Betik kurulumu

1. Platform ağacından bir betik seç. Türkçe kılavuz <code>efem360.readme.tr.md</code>, İngilizce kılavuz <code>efem360.readme.md</code> dosyasında yer alır.
2. Kılavuzdan desteklenen sayfaları ve istenen izinleri incele. **Kurulum dosyası** bağlantısı ham JavaScript dosyasını açar. GitHub kaynak görünümündeki **Raw** düğmesi de aynı dosyaya gider.
3. Userscript yöneticisinde kurulumu onayla ve eşleşen sayfayı yenile. Tarayıcı JavaScript’i düz metin olarak gösterirse yöneticinin URL’den kurma veya içe aktarma seçeneğinde aynı adresi kullan.

<a id="which-userscript-managers-are-supported"></a>
<a id="hangi-kullanıcı-betiği-yöneticileriyle-kullanılabilir"></a>

### Yöneticiler ve uyumluluk

[Tampermonkey](https://www.tampermonkey.net/) · [Violentmonkey](https://violentmonkey.github.io/) · [Greasemonkey](https://www.greasespot.net/)

Uyumluluk betiğe, tarayıcıya ve yöneticinin sürümüne bağlıdır. Kılavuzdaki <code>@match</code>, <code>@grant</code> ve <code>@connect</code> alanlarını kontrol et. Eski <code>GM_getValue</code> ve <code>GM_xmlhttpRequest</code> çağrıları, eşzamansız <code>GM.getValue()</code> ve <code>GM.xmlHttpRequest()</code> çağrılarıyla aynı şekilde çalışmayabilir. <code>unsafeWindow</code> kullanan betiklerde sayfa bağlamı da önemlidir. Aynı betiği tek yöneticide etkin tut.

<a id="güncelleme"></a>

### Güncellemeler

Yöneticin güncelleme denetimini destekliyorsa kurulu kopyadaki <code>@updateURL</code> ve <code>@downloadURL</code> alanlarını kullanır. Sürüm ve kurulum ayrıntıları her projenin kılavuzunda yer alır.

---

<a id="adding-a-new-project"></a>
<a id="katkı-ve-yeni-proje-düzeni"></a>
<a id="contribute"></a>

## Katkı ve destek

[![Katkı rehberi](https://img.shields.io/badge/Katk%C4%B1%20rehberi-4C1D95?style=for-the-badge)](./CONTRIBUTING.md)
[![Özellik iste](https://img.shields.io/badge/%C3%96zellik%20iste-075985?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md)
[![Güvenlik bildirimi](https://img.shields.io/badge/G%C3%BCvenlik%20bildirimi-9F1239?style=for-the-badge)](./SECURITY.md)

- [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md) veya [özellik iste](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md).
- Yeni bir betik eklerken JavaScript dosyasını ve iki dildeki kılavuzu hedef platform altında ayrı bir proje klasöründe tut. [Katkı rehberi](./CONTRIBUTING.md)
- Katılım kuralları ve güvenlik açığı bildirimi için [Davranış Kuralları](./CODE_OF_CONDUCT.md) ve [Güvenlik](./SECURITY.md).

### Lisans

Depo lisansını ve varsa betiğe ait özel lisans ile üçüncü taraf atıflarını birlikte incele. [Depo lisansı](./LICENSE)

**Geliştirici:** [Kemal Kalender · efem360](https://github.com/efem360) · [Resmî portföy](https://efem360.github.io/tr/)
