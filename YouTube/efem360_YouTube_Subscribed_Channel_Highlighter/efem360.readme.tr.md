<div align="center">

# ✦ efem360 YouTube Abone Olunan Kanal Vurgulayıcı

### Zaten Abone Olduğunuz Kanalları Vurgulama

**Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre takip eden; eşleşen kanal bağlantılarını YouTube sayfalarında yeşil renkle vurgulayan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Bakımını yürüten Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube akışlarında, arama sonuçlarında veya yorumlarda gezinirken bir kanala zaten abone olunup olunmadığını hemen anlamak her zaman kolay değildir.

efem360 YouTube Abone Olunan Kanal Vurgulayıcı, abonelik kayıtlarını tutar ve eşleşen kanal bağlantılarını yeşil renkle vurgular. Kanal kimliği, kullanıcı adı ve kanal adı üzerinden eşleştirme yapabilir; öncelikli tanımlayıcı kanal kimliğidir.

Kaynak kodu GitHub Gist üzerinden senkronizasyon ve userscript menü arayüzü içerir. Senkronizasyonu etkinleştirmeden önce yapılandırılmış Gist kaynağını ve izinleri inceleyin.

<a id="guide-features"></a>

## Temel Özellikler

- Abone olunan kanalları kanal kimliğiyle takip eder.
- İkincil tanımlayıcı olarak kullanıcı adı/handle ve kanal adı eşleştirmesini destekler.
- Eşleşen kanal bağlantılarını yeşil renkle vurgular.
- Abonelik kayıtlarını userscript yöneticisi depolamasında saklar.
- Senkronizasyon ve yönetim için menü komutları sunar.
- GitHub Gist senkronizasyonunu destekler.
- Userscript depolama değişikliklerini dinler.
- Dinamik güncellenen YouTube sayfalarındaki kanal bağlantılarını tarar.
- Kaynak kodunda güncelleme kontrol mantığı içerir.

## Eşleştirme Önceliği

Script birden fazla tanımlayıcıyı destekler:

1. Kanal kimliği.
2. Kullanıcı adı/handle.
3. Kanal görünen adı.

Görünen adlar ve handle değerleri değişebildiği veya her bağlamda benzersiz olmayabildiği için kanal kimliği tercih edilen eşleştirme anahtarıdır.

Sayfa kullanılabilir kanal bilgisi sunmuyorsa bağlantı güvenilir biçimde vurgulanamaz.

## Senkronizasyon

Kaynak kodu şu alan adlarına erişim tanımlar:

- `gist.github.com`
- `gist.githubusercontent.com`

Bu alanlar yapılandırılmış senkronizasyon/güncelleme akışında kullanılır.

Abonelik kayıtları `GM_setValue` ile saklanır ve `GM_getValue` ile okunur. Script ayrıca userscript yöneticisi üzerinden yapılan değişiklikleri izlemek için depolama değişikliği dinleyicisi tanımlar.

Yapılandırılmış Gist uç noktası harici bir kaynaktır. Sahibi ve içeriği efem360 deposunun kontrolünde değildir.

## Vurgulama Davranışı

Bir kanal bağlantısı bulunduğunda:

1. Script bağlantıdan veya çevresindeki sayfa verisinden kullanılabilir kanal tanımlayıcılarını çıkarır.
2. Bu değerleri saklanan abonelik kayıtlarıyla karşılaştırır.
3. Eşleşme bulunursa bağlantıya yeşil vurgulama stili uygulanır.
4. YouTube yeni içerik ekledikçe yeni bağlantılar da işlenir.

Script yalnızca bağlantı sunumunu değiştirir. Kanala abone olmaz, aboneliği değiştirmez veya kanalın gerçek adını değiştirmez.

<a id="guide-installation"></a>

## Kurulum

1. Tanımlı GM API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Tanımlı Gist bağlantı izinlerini onaylayın.
5. Abonelik kayıtlarını senkronize etmek için userscript menüsünü kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Subscribed-Channel-Highlighter.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_xmlhttpRequest`, `GM_info` |
| Bağlanılan alanlar | `gist.github.com`, `gist.githubusercontent.com` |
| Çerçeve davranışı | `@noframes` |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

## Gizlilik ve Harici İletişim

- Abonelik kayıtları userscript yöneticisi üzerinden saklanır.
- Script yapılandırılmış GitHub Gist alanlarıyla iletişim kurabilir.
- Gist senkronizasyon hedefi efem360 deposunun dışındadır.
- Script efem360'a ait abonelik veritabanı tanımlamaz.
- Senkronizasyonu kullanmadan önce yapılandırılmış Gist uç noktasını ve erişim modelini inceleyin.

Gist'e senkronize edilen verilerin özel olduğunu varsaymayın. GitHub Gist görünürlüğü ve erişimi, yapılandırılmış kaynağa ve izinlerine bağlıdır.

## Uyumluluk

Script `www.youtube.com` alan adını hedefler ve çerçeveleri hariç tutar.

YouTube'un mevcut kanal bağlantılarına ve sayfa renderer'larına bağlıdır. Bazı sayfalar kanal kimliği, bazıları yalnızca handle veya görünen ad sunabilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Tanımlayıcı kullanılabilirliği:** Vurgulama için sayfadan kanal verisi çıkarılabilmelidir.
2. **Ad değişiklikleri:** Kanal görünen adı eşleştirmesi kanal adını değiştirdiğinde eskiyebilir.
3. **Harici senkronizasyon:** Gist kullanılabilirliği ve izinleri senkronizasyonu etkiler.
4. **Üçüncü taraf kaynak:** Yapılandırılmış Gist bu deponun kontrolünde değildir.
5. **Renderer farklılıkları:** Arama, yorumlar, akışlar ve diğer alanlar kanal bağlantılarını farklı gösterebilir.
6. **Abonelik değiştirmez:** Script yalnızca vurgular; abone olmaz veya abonelikten çıkmaz.
7. **Eksiksiz eşleşme garantisi yoktur:** Tanınabilir kanal verisi olmayan bağlantılar vurgulanmayabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Hiçbir kanal vurgulanmıyor**

- Abonelik kayıtlarının senkronize edildiğini doğrulayın.
- Geçerli sayfanın kanal kimliği, handle veya ad sunduğunu kontrol edin.
- Userscript'in YouTube üzerinde etkin olduğunu doğrulayın.

**Gist senkronizasyonu başarısız**

- Userscript yöneticisinin `GM_xmlhttpRequest` iznini kontrol edin.
- Yapılandırılmış Gist'in erişilebilir olduğunu doğrulayın.
- Tarayıcı konsolu ve ağ hatalarını inceleyin.

**Adını değiştiren kanal vurgulanmıyor**

Saklanan kaydın geçerli kanal kimliğini içerip içermediğini kontrol edin. Kanal kimliği eşleştirmesi görünen ad eşleştirmesine tercih edilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Eşleştirme önceliğini açık tutun.
- Kararlı tanımlayıcı olarak kanal kimliğini tercih edin.
- Yapılandırılmış Gist URL'sini ve izinleri inceleyin.
- Senkronizasyon ve güncelleme kontrol hedeflerini belgelerde tutun.
- Depolama değişikliği dinleyicisinin davranışını doğrulayın.
- Veri biçimi, uzak hedef veya eşleştirme kuralları değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve yapılandırılmış entegrasyonu açıklar. Yapılandırılmış Gist'in, her kanal tanımlayıcısının veya her YouTube sayfa renderer'ının canlı test edildiği iddiasında bulunmaz.

## Üst Proje Atfı

Kaynak kodu, özgün abone olunan kanal denetleyici projesiyle ilişkili harici bir güncelleme kontrol URL'si içerir. Geçerli üst proje atfı için kaynak yorumlarını ve lisans bildirimlerini inceleyin. efem360 tarafından bakımı yapılan userscript meta verilerinde yazar **Kemal Kalender** olarak belirtilmiştir.

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında yürütülmektedir. Dağıtım koşulları için depo lisansını ve kaynak bildirimlerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Abone Kanal Vurgulayıcı` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_setValue`<br>`GM_getValue`<br>`GM_addValueChangeListener`<br>`GM_registerMenuCommand`<br>`GM_xmlhttpRequest`<br>`GM_info` |
| Harici bağlantı izinleri | `gist.github.com`<br>`gist.githubusercontent.com` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `document.cookie`

Örnek DOM seçicileri: `ytd-channel-name #text`, `#channel-title #text`, `.yt-lockup-metadata-view-model__title`, `ytd-channel-name`, `ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, `, `ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead`, `ytd-channel-name #text, #channel-header-container #text, `, `ytd-subscribe-button-renderer button, `

### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

İzin verilen harici ana makineler: `gist.github.com`<br>`gist.githubusercontent.com`.

Meta veride `@require` bağımlılığı yoktur.

### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlangıç ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa yeniden yükleme sonrasında kalıcılığı doğrulayın.
4. Harici izin ve bağımlılıkların erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde çalışmadığını doğrulayın.
6. Site güncellemelerinde seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.
## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
