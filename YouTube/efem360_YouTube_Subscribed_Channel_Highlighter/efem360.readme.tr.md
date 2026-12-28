<div align="center">

# ✦ efem360 YouTube Abone Olunan Kanal Vurgulayıcı

**Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre takip eden; eşleşen kanal bağlantılarını YouTube sayfalarında yeşil renkle vurgulayan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

**Kemal Kalender · efem360**

</div>

---

## 📖 İçindekiler

- [1. Proje hakkında](#guide-project)
- [2. Özellikler](#guide-features)
- [3. Desteklenen sayfalar ve gereksinimler](#guide-requirements)
- [4. Kurulum ve güncelleme](#guide-installation)
- [5. Kullanım ve ayarlar](#guide-usage)
- [6. Mimari ve kaynak kod başvurusu](#guide-implementation)
  - [Eşleştirme Önceliği](#chapter-implementation-1)
  - [Senkronizasyon](#chapter-implementation-2)
  - [Vurgulama Davranışı](#chapter-implementation-3)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-4)
  - [Üst Proje Atfı](#chapter-implementation-5)
  - [Kaynak Kod Düzeyinde Teknik Başvuru](#chapter-implementation-6)
- [7. İzinler, veri ve gizlilik](#guide-privacy)
- [8. Uyumluluk ve sınırlamalar](#guide-limits)
- [9. Sorun giderme](#guide-troubleshooting)
- [10. Doğrulama senaryoları](#guide-verification)
- [11. Bakım ve sürüm geçmişi](#guide-maintenance)
- [12. Lisans ve proje bağlantıları](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. Proje hakkında

<a id="chapter-project-1"></a>

### Genel Bakış

YouTube akışlarında, arama sonuçlarında veya yorumlarda gezinirken bir kanala zaten abone olunup olunmadığını hemen anlamak her zaman kolay değildir.

efem360 YouTube Abone Olunan Kanal Vurgulayıcı, abonelik kayıtlarını tutar ve eşleşen kanal bağlantılarını yeşil renkle vurgular. Kanal kimliği, kullanıcı adı ve kanal adı üzerinden eşleştirme yapabilir; öncelikli tanımlayıcı kanal kimliğidir.

Kaynak kodu GitHub Gist üzerinden senkronizasyon ve userscript menü arayüzü içerir. Senkronizasyonu etkinleştirmeden önce yapılandırılmış Gist kaynağını ve izinleri inceleyin.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Abone olunan kanalları kanal kimliğiyle takip eder.
- İkincil tanımlayıcı olarak kullanıcı adı/handle ve kanal adı eşleştirmesini destekler.
- Eşleşen kanal bağlantılarını yeşil renkle vurgular.
- Abonelik kayıtlarını userscript yöneticisi depolamasında saklar.
- Senkronizasyon ve yönetim için menü komutları sunar.
- GitHub Gist senkronizasyonunu destekler.
- Userscript depolama değişikliklerini dinler.
- Dinamik güncellenen YouTube sayfalarındaki kanal bağlantılarını tarar.
- Kaynak kodunda güncelleme kontrol mantığı içerir.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_xmlhttpRequest`, `GM_info` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Subscribed-Channel-Highlighter.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Abonelikleri yükle, abone olunan bir kanal bağlantısını ilgisiz bir bağlantıyla karşılaştır.
2. **Beklenen sonuç.** Betik eşleşen kanal tanımlayıcısını tanıdığında vurguyu kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Eşleştirme Önceliği

Script birden fazla tanımlayıcıyı destekler:

1. Kanal kimliği.
2. Kullanıcı adı/handle.
3. Kanal görünen adı.

Görünen adlar ve handle değerleri değişebildiği veya her bağlamda benzersiz olmayabildiği için kanal kimliği tercih edilen eşleştirme anahtarıdır.

Sayfa kullanılabilir kanal bilgisi sunmuyorsa bağlantı güvenilir biçimde vurgulanamaz.

<a id="chapter-implementation-2"></a>

### Senkronizasyon

Kaynak kodu şu alan adlarına erişim tanımlar:

- `gist.github.com`
- `gist.githubusercontent.com`

Bu alanlar yapılandırılmış senkronizasyon/güncelleme akışında kullanılır.

Abonelik kayıtları `GM_setValue` ile saklanır ve `GM_getValue` ile okunur. Script ayrıca userscript yöneticisi üzerinden yapılan değişiklikleri izlemek için depolama değişikliği dinleyicisi tanımlar.

Yapılandırılmış Gist uç noktası harici bir kaynaktır. Sahibi ve içeriği efem360 deposunun kontrolünde değildir.

<a id="chapter-implementation-3"></a>

### Vurgulama Davranışı

Bir kanal bağlantısı bulunduğunda:

1. Script bağlantıdan veya çevresindeki sayfa verisinden kullanılabilir kanal tanımlayıcılarını çıkarır.
2. Bu değerleri saklanan abonelik kayıtlarıyla karşılaştırır.
3. Eşleşme bulunursa bağlantıya yeşil vurgulama stili uygulanır.
4. YouTube yeni içerik ekledikçe yeni bağlantılar da işlenir.

Script yalnızca bağlantı sunumunu değiştirir. Kanala abone olmaz, aboneliği değiştirmez veya kanalın gerçek adını değiştirmez.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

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

<a id="chapter-implementation-5"></a>

### Üst Proje Atfı

Kaynak kodu, özgün abone olunan kanal denetleyici projesiyle ilişkili harici bir güncelleme kontrol URL'si içerir. Geçerli üst proje atfı için kaynak yorumlarını ve lisans bildirimlerini inceleyin. efem360 tarafından bakımı yapılan userscript meta verilerinde yazar **Kemal Kalender** olarak belirtilmiştir.

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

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

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `document.cookie`

Örnek DOM seçicileri: `ytd-channel-name #text`, `#channel-title #text`, `.yt-lockup-metadata-view-model__title`, `ytd-channel-name`, `ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, `, `ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead`, `ytd-channel-name #text, #channel-header-container #text, `, `ytd-subscribe-button-renderer button, `

#### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

İzin verilen harici ana makineler: `gist.github.com`<br>`gist.githubusercontent.com`.

Meta veride `@require` bağımlılığı yoktur.

#### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlangıç ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa yeniden yükleme sonrasında kalıcılığı doğrulayın.
4. Harici izin ve bağımlılıkların erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde çalışmadığını doğrulayın.
6. Site güncellemelerinde seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.


---

<a id="guide-privacy"></a>

## 🔐 7. İzinler, veri ve gizlilik

| Başlık bildirimi | Değer |
|---|---|
| Harici bağlantı izni, `@connect` | `gist.github.com`, `gist.githubusercontent.com` |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### Gizlilik ve Harici İletişim

- Abonelik kayıtları userscript yöneticisi üzerinden saklanır.
- Script yapılandırılmış GitHub Gist alanlarıyla iletişim kurabilir.
- Gist senkronizasyon hedefi efem360 deposunun dışındadır.
- Script efem360'a ait abonelik veritabanı tanımlamaz.
- Senkronizasyonu kullanmadan önce yapılandırılmış Gist uç noktasını ve erişim modelini inceleyin.

Gist'e senkronize edilen verilerin özel olduğunu varsaymayın. GitHub Gist görünürlüğü ve erişimi, yapılandırılmış kaynağa ve izinlerine bağlıdır.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script `www.youtube.com` alan adını hedefler ve çerçeveleri hariç tutar.

YouTube'un mevcut kanal bağlantılarına ve sayfa renderer'larına bağlıdır. Bazı sayfalar kanal kimliği, bazıları yalnızca handle veya görünen ad sunabilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Tanımlayıcı kullanılabilirliği:** Vurgulama için sayfadan kanal verisi çıkarılabilmelidir.
2. **Ad değişiklikleri:** Kanal görünen adı eşleştirmesi kanal adını değiştirdiğinde eskiyebilir.
3. **Harici senkronizasyon:** Gist kullanılabilirliği ve izinleri senkronizasyonu etkiler.
4. **Üçüncü taraf kaynak:** Yapılandırılmış Gist bu deponun kontrolünde değildir.
5. **Renderer farklılıkları:** Arama, yorumlar, akışlar ve diğer alanlar kanal bağlantılarını farklı gösterebilir.
6. **Abonelik değiştirmez:** Script yalnızca vurgular; abone olmaz veya abonelikten çıkmaz.
7. **Eksiksiz eşleşme garantisi yoktur:** Tanınabilir kanal verisi olmayan bağlantılar vurgulanmayabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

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


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Abonelikleri yükle, abone olunan bir kanal bağlantısını ilgisiz bir bağlantıyla karşılaştır. Betik eşleşen kanal tanımlayıcısını tanıdığında vurguyu kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve yapılandırılmış entegrasyonu açıklar. Yapılandırılmış Gist'in, her kanal tanımlayıcısının veya her YouTube sayfa renderer'ının canlı test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Eşleştirme önceliğini açık tutun.
- Kararlı tanımlayıcı olarak kanal kimliğini tercih edin.
- Yapılandırılmış Gist URL'sini ve izinleri inceleyin.
- Senkronizasyon ve güncelleme kontrol hedeflerini belgelerde tutun.
- Depolama değişikliği dinleyicisinin davranışını doğrulayın.
- Veri biçimi, uzak hedef veya eşleştirme kuralları değişirse bu belgeyi güncelleyin.


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Subscribed-Channel-Highlighter.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında yürütülmektedir. Dağıtım koşulları için depo lisansını ve kaynak bildirimlerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
