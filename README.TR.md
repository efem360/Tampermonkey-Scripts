<div align="center">

<h1><img src="./assets/efem360-userscripts.webp" width="1200" alt="efem360 Userscripts"></h1>

**YouTube, Google, Instagram, WhatsApp ve LinkedIn için bağımsız tarayıcı betikleri.**

[Platformları keşfet](#platforms) · [Betik kurulumu](#install) · [Katkı ve destek](#contribute) · **[English](./README.md)**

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
<a href="./YouTube/README.TR.md"><img src="https://img.shields.io/badge/YouTube-B91C1C?style=for-the-badge&amp;logo=youtube&amp;logoColor=white" alt="YouTube proje ağacı"></a>
<p>Oynatma, görünüm, abonelikler ve YouTube Music araçları.</p>
</td>
<td width="50%" valign="top">
<a href="./Google/README.TR.md"><img src="https://img.shields.io/badge/Google-1D4ED8?style=for-the-badge&amp;logo=google&amp;logoColor=white" alt="Google proje ağacı"></a>
<p>Google Arama, Görseller ve Gmail için kısayollar.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./Instagram/README.TR.md"><img src="https://img.shields.io/badge/Instagram-A21CAF?style=for-the-badge&amp;logo=instagram&amp;logoColor=white" alt="Instagram proje ağacı"></a>
<p>Akış düzeni, video denetimleri ve medya araçları.</p>
</td>
<td width="50%" valign="top">
<a href="./WhatsApp/README.TR.md"><img src="https://img.shields.io/badge/WhatsApp-047857?style=for-the-badge&amp;logo=whatsapp&amp;logoColor=white" alt="WhatsApp proje ağacı"></a>
<p>Sohbet bazlı çeviri ve numaradan sohbet açma.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="./LinkedIn/README.TR.md"><img src="https://img.shields.io/badge/LinkedIn-075985?style=for-the-badge&amp;logo=linkedin&amp;logoColor=white" alt="LinkedIn proje ağacı"></a>
<p>Herkese açık profil görünümü için tarayıcı betiği.</p>
</td>
</tr>
</tbody>
</table>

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

- [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md) veya [özellik iste](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md).
- Yeni bir betik eklerken JavaScript dosyasını ve iki dildeki kılavuzu hedef platform altında ayrı bir proje klasöründe tut. [Katkı rehberi](./CONTRIBUTING.md)
- Katılım kuralları ve güvenlik açığı bildirimi için [Davranış Kuralları](./CODE_OF_CONDUCT.md) ve [Güvenlik](./SECURITY.md).

### Lisans

Depo lisansını ve varsa betiğe ait özel lisans ile üçüncü taraf atıflarını birlikte incele. [Depo lisansı](./LICENSE)
