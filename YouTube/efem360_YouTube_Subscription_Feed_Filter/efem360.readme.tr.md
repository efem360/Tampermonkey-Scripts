<div align="center">

# ✦ efem360 YouTube Abonelik Akışı Filtresi

**YouTube ana sayfa, öneri ve Keşfet akışlarını kullanıcının abonelik listesine göre filtreleyen; senkronizasyon ve yalnızca abone olunan kanallar modunu sunan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Subscription-Feed-Filter.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Abonelik Verileri](#chapter-implementation-1)
  - [Filtreleme Davranışı](#chapter-implementation-2)
  - [Çalışma Şekli](#chapter-implementation-3)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-4)
  - [Kaynak Kod Düzeyinde Teknik Başvuru](#chapter-implementation-5)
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

YouTube ana sayfası, Keşfet akışı ve izleme önerileri kullanıcının abone olmadığı kanallardan videolar içerebilir.

efem360 YouTube Abonelik Akışı Filtresi, aboneliklerin yerel bir temsilini tutar ve desteklenen akışları bu listeye göre filtreler. Yalnızca abone olunan kanallar modu etkin olduğunda abonelik listesiyle eşleştirilemeyen video kartları mevcut uygulamanın kurallarına göre görünür akıştan çıkarılır.

Script kullanıcının gerçek aboneliklerini değiştirmez ve kanallardan abonelikten çıkmaz.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Kullanıcının YouTube abonelik sayfasından abonelik verilerini senkronize eder.
- Abonelik kayıtlarını userscript yöneticisi depolamasında saklar.
- Akış karşılaştırmaları için bellek içi kanal haritası oluşturur.
- Desteklenen ana sayfa video kartlarını filtreler.
- Desteklenen öneri kartlarını filtreler.
- Desteklenen Keşfet akışı öğelerini filtreler.
- Açılıp kapatılabilen yalnızca abone olunan kanallar modu sunar.
- YouTube'un dinamik sayfa güncellemelerini işler.
- Seçili YouTube hizmet kanalları için sistem kanalı izin listesi içerir.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `*://*.youtube.com/*`, `*://*.youtube-nocookie.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `GM_setValue`, `GM_getValue`, `unsafeWindow` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Subscription-Feed-Filter.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.

<a id="chapter-installation-1"></a>

### Kurulum ve İlk Yapılandırma

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u açıp abonelikler sayfasına gidin.
5. Scriptin sunduğu abonelik senkronizasyon işlemini çalıştırın.
6. Desteklenen akışlarda yalnızca abone olunan kanallar modunu etkinleştirin.

[Userscript kaynak kodunu aç / kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Abonelikleri eşitle, ana sayfa ve izleme sayfasında bilinen kanal kartlarını karşılaştır.
2. **Beklenen sonuç.** Her desteklenen görünümde hangi kartların görünür kaldığını kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Abonelik Verileri

Script kullanıcının YouTube abonelik listesindeki kanal bilgilerini kullanır.

Kaynak kodu abonelik kayıtlarının haritasını tutar ve akış kartlarını karşılaştırırken kanal kimliklerinden yararlanır. Kanal kimliği eşleştirmesi görünen ad karşılaştırmasından daha güvenilirdir; çünkü kanal adlarının benzersiz olması garanti değildir.

İlk senkronizasyon için kullanıcının YouTube abonelikler sayfasını açabilmesi gerekir.

<a id="chapter-implementation-2"></a>

### Filtreleme Davranışı

Yalnızca abone olunan kanallar modu kapalıyken script abonelik kısıtlaması uygulamaz.

Mod açıkken desteklenen video kartlarını saklanan abonelik haritasına göre kontrol eder. Abone olunan bir kanalla eşleştirilemeyen kartlar mevcut kaynak kurallarına göre filtrelenir.

Seçili sistem/hizmet kanalları, sıradan abone olunmamış içerik üreticileri gibi değerlendirilmemeleri için önceden tanımlanmış izin listesi üzerinden işlenir.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Kaydedilmiş abonelik verilerini `GM_getValue` ile yükler.
3. Kanal eşleştirmesi için bellek içi harita oluşturur.
4. Abonelik senkronizasyon akışı YouTube abonelik arayüzünden kanal kayıtlarını okur.
5. Güncellenen kayıtlar `GM_setValue` ile saklanır.
6. Akış kartları kanal kimlikleri açısından incelenir ve haritayla karşılaştırılır.
7. Yalnızca abone olunan kanallar modu, eşleşmeyen kartların filtrelenip filtrelenmeyeceğini belirler.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube web alan adları ve YouTube no-cookie alan adı desenleri |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM_setValue`, `GM_getValue`, `unsafeWindow` |
| Harici API | Tanımlanmamıştır |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Abonelik Filtresi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://*.youtube.com/*`<br>`*://*.youtube-nocookie.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_setValue`<br>`GM_getValue`<br>`unsafeWindow` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Subscription_Feed_Filter` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `XMLHttpRequest`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `unsafeWindow`

Örnek DOM seçicileri: `a[href]`, `ytd-channel-renderer, ytd-grid-channel-renderer`, `#channel-title, ytd-channel-name #text, #text.ytd-channel-name`, `ytd-guide-section-renderer`, `ytd-guide-entry-renderer a#endpoint`, `.title`, `ytd-watch-metadata #owner, ytd-video-owner-renderer`, `ytd-subscribe-button-renderer, yt-subscribe-button-view-model`

#### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`

Meta veride `@connect` izni tanımlanmamıştır.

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
| Harici bağlantı izni, `@connect` | belirtilmemiş |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### Gizlilik ve Veri İşleme

- Abonelik kayıtları userscript yöneticisi üzerinden saklanır.
- Script abonelik listesini efem360 sunucusuna göndermez.
- Üçüncü taraf abonelik senkronizasyon servisi tanımlamaz.
- Kanal eşleştirmesi sayfa içinde yerel olarak yapılır.
- İlk veri kaynağı olarak YouTube'un kendi abonelik sayfasını kullanır.

Abonelik bilgisi hassas hesap bağlamıdır. Userscript yöneticisi profilini koruyun ve yöneticinin sunduğu depolama eşitlemesini ayrıca değerlendirin.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script YouTube ve YouTube no-cookie alan adı desenlerini hedefler.

Mevcut abonelik sayfası yapısına ve desteklenen video kartı renderer'larının sunduğu kanal bilgilerine bağlıdır. Kullanılabilir kanal verisi olmayan kartlar doğru sınıflandırılamayabilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **İlk senkronizasyon:** Yalnızca abone olunan kanallar filtresinin doğru çalışması için abonelik listesi senkronize edilmelidir.
2. **Kanal meta verisi:** Kanal kimliği bulunmayan kartlar eşleştirilemeyebilir.
3. **Renderer farklılıkları:** Ana sayfa, Keşfet ve öneri kartları farklı kanal yapıları sunabilir.
4. **Dinamik içerik:** YouTube ilk yüklemeden sonra kart ekleyebilir veya değiştirebilir.
5. **Abonelik değiştirmez:** Script kullanıcı adına abone olmaz veya abonelikten çıkmaz.
6. **Sistem kanalı izin listesi:** Önceden tanımlanmış sistem kanalları normal kanallardan farklı işlenebilir.
7. **Sunucu yedeği yoktur:** Script abonelik verileri için projeye ait bulut yedeği sunmaz.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Yalnızca abone olunan kanallar modunda video görünmüyor**

- Abonelik listesinin senkronize edildiğini doğrulayın.
- Geçerli akış kartlarının kanal verisi sunduğunu kontrol edin.
- Akışın kendisinin yüklendiğini doğrulamak için filtreyi geçici olarak kapatın.

**Abone olunmayan kanallar görünmeye devam ediyor**

Kart geçerli eşleştiricinin tanımadığı bir kanal kimliği sunuyor olabilir veya sistem kanalı izin listesinde bulunabilir.

**Kaydırdıktan sonra filtreleme duruyor**

YouTube yeni yüklenen kartlar için farklı renderer kullanmaya başlamış olabilir. Sayfa gözlemcisini ve kanal çıkarma seçicilerini yeniden kontrol edin.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Abonelikleri eşitle, ana sayfa ve izleme sayfasında bilinen kanal kartlarını karşılaştır. Her desteklenen görünümde hangi kartların görünür kaldığını kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan filtreleme modelini açıklar. Her akış renderer'ının veya abonelik durumunun canlı test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Abonelik depolama biçimini ve kanal haritasını eş zamanlı tutun.
- Görünen ad yerine kanal kimliğini tercih edin.
- Sistem kanalı istisnalarını açıkça tanımlayın.
- YouTube arayüzü değişikliklerinden sonra abonelik sayfası veri çıkarımını yeniden kontrol edin.
- Ana sayfa, Keşfet ve öneriler için filtrelemeyi ayrı doğrulayın.
- Yeni akış alanları veya depolama davranışı eklendiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş abone olunan kanal akışı filtreleme ve abonelik senkronizasyonu. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Subscription-Feed-Filter.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Subscription-Feed-Filter.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
