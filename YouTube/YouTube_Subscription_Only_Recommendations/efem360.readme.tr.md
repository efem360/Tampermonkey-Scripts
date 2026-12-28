<div align="center">

# ✦ efem360 YouTube Önerilerini Yalnızca Abone Olunan Kanallarla Sınırla

**YouTube abonelik kayıtlarını senkronize eden ve mod etkinleştirildiğinde yalnızca abone olunan kanalları görünür bırakmak için desteklenen önerileri filtreleyen userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./YouTube-Subscription-Only-Recommendations.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Abonelik Senkronizasyonu](#chapter-implementation-1)
  - [Filtreleme Akışı](#chapter-implementation-2)
  - [Dinamik Sayfa İşleme](#chapter-implementation-3)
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

YouTube öneri akışları, abone olunan kanalların videolarını daha geniş öneri sinyalleriyle seçilen videolarla birlikte gösterir. Her akışta istenmeyen kanalları elle ayıklamak tekrarlanan bir işlemdir.

efem360 YouTube Önerilerini Yalnızca Abone Olunan Kanallarla Sınırla, yerel abonelik haritası tutar ve desteklenen video kartlarını bu haritaya göre filtreler. Yalnızca abone olunan kanallar modu etkin olduğunda saklanan aboneliklerle eşleşmeyen kartlar mevcut kaynak kurallarına göre görünür akıştan çıkarılır.

Script gerçek abonelik listesini veya hesap ilişkilerini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Kullanıcının YouTube aboneliklerinden kanal kayıtlarını senkronize eder.
- Abonelik kayıtlarını userscript yöneticisi depolamasında saklar.
- Kanal eşleştirmesi için bellek içi harita tutar.
- Desteklenen YouTube öneri akışlarını filtreler.
- Yalnızca abone olunan kanallar modu sunar.
- Kullanıcının filtrelemeyi kapatıp normal akışa dönmesine izin verir.
- MutationObserver ile sonradan eklenen kartları işler.
- Seçili YouTube sistem kanalları için önceden tanımlanmış izin listesi içerir.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./YouTube-Subscription-Only-Recommendations.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Abonelikleri eşitle ve önerilere dön.
2. **Beklenen sonuç.** Abone olunan kanalı, abone olunmayan kanalı ve varsa tanımlanan istisnayı ayrı ayrı kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Abonelik Senkronizasyonu

İlk senkronizasyon için kullanıcının YouTube abonelikler sayfasına erişmesi gerekir.

Script sayfadan kanal kayıtlarını okur ve `GM_setValue` üzerinden saklar. Kaydedilen kayıtlar `GM_getValue` ile yüklenir ve akış eşleştiricisinde kullanılan haritaya dönüştürülür.

Kanal adları değişebildiği veya farklı kanallar tarafından paylaşılabildiği için kanal kimlikleri tercih edilir.

<a id="chapter-implementation-2"></a>

### Filtreleme Akışı

1. YouTube abonelikler sayfasını açın.
2. Scriptin sunduğu senkronizasyon kontrolünü çalıştırın.
3. Script alınan kanal kayıtlarını saklar.
4. Eklenen kontrol üzerinden yalnızca abone olunan kanallar modunu etkinleştirin.
5. Desteklenen öneri kartları saklanan kanal haritasına göre kontrol edilir.
6. Eşleşen abone kanalı bulunmayan kartlar mevcut uygulamaya göre filtrelenir.
7. Normal akış davranışına dönmek için modu kapatın.

<a id="chapter-implementation-3"></a>

### Dinamik Sayfa İşleme

YouTube tek sayfa uygulaması kullanır ve kullanıcı kaydırdıkça yeni kartlar yükler.

Script sonradan eklenen sayfa içeriğini algılamak ve uygun video kartlarını işlemek için MutationObserver kullanır. Ayrıca mevcut renderer yapısına ve kartların sunduğu kanal meta verilerine bağlıdır.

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
| Script adı | `efem360 YouTube Önerilerini Yalnızca Abone Olunan Kanallarla Sınırla` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://*.youtube.com/*`<br>`*://*.youtube-nocookie.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_setValue`<br>`GM_getValue`<br>`unsafeWindow` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Subscription_Only_Recommendations` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `XMLHttpRequest`, `setInterval`, `setTimeout`, `GM storage APIs`, `unsafeWindow`

Kaynakta tanımlanan örnek DOM seçicileri: `a[href]`, `ytd-channel-renderer, ytd-grid-channel-renderer`, `#channel-title, ytd-channel-name #text, #text.ytd-channel-name`, `ytd-guide-section-renderer`, `ytd-guide-entry-renderer a#endpoint`, `.title`, `ytd-watch-metadata #owner, ytd-video-owner-renderer`, `ytd-subscribe-button-renderer, yt-subscribe-button-view-model`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

#### Manuel Doğrulama ve Bakım

1. Scripti eşleşen bir sayfada etkinleştirip başlangıç davranışını kontrol edin.
2. Ana özelliği hedef sayfa öğesi üzerinde doğrulayın.
3. DOM gözlemi varsa dinamik içerik ve SPA gezinmesi sonrasında yeniden çalışmayı kontrol edin.
4. Depolama varsa ayarların sayfa yenilemesinden sonra korunmasını doğrulayın.
5. Harici bağlantı veya bağımlılık varsa erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmadığını doğrulayın.
7. Site güncellemelerinde meta verileri ve seçicileri yeniden inceleyin.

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

- Abonelik kayıtları userscript yöneticisi üzerinden yerel olarak saklanır.
- Script projeye ait bulut abonelik veritabanı tanımlamaz.
- Harici Gist senkronizasyon uç noktası tanımlamaz.
- Akış eşleştirmesi tarayıcı içinde yapılır.
- İlk veri kaynağı oturum açılmış kullanıcının YouTube abonelikler sayfasıdır.

Abonelik kayıtları hesapla ilişkili bilgidir. Userscript yöneticisi profilini koruyun ve paylaşılan tarayıcı profilinde kullanmadan önce yönetici düzeyindeki depolama eşitlemesini değerlendirin.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script YouTube web ve no-cookie alan adı desenlerini hedefler.

Mevcut abonelik sayfasına, video kartı renderer'larına ve YouTube'un sunduğu kanal kimliklerine bağlıdır. Eksik veya değişmiş kanal meta verisine sahip kartlar doğru sınıflandırılamayabilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **İlk senkronizasyon gereklidir:** Filtreleme doğruluğu güncel abonelik listesine bağlıdır.
2. **Kanal meta verisi gereklidir:** Tanınabilir kanal bilgisi olmayan kartlar eşleşmeyebilir.
3. **Renderer değişiklikleri:** YouTube öneri kartlarının yapısını değiştirebilir.
4. **Dinamik yükleme:** Sonradan eklenen kartların gözlemci tarafından algılanması gerekir.
5. **Hesap değişikliği yoktur:** Script abone olmaz veya abonelikten çıkmaz.
6. **Sistem kanalı istisnaları:** Seçili YouTube sistem kanalları önceden tanımlanmış izin listesiyle işlenebilir.
7. **Uzak yedek yoktur:** Abonelik verileri efem360 servisine yedeklenmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Hiç öneri kalmıyor**

- Abonelik listesini yeniden senkronize edin.
- Geçerli kartların kanal kimliklerini sunduğunu kontrol edin.
- YouTube akışının normal yüklendiğini doğrulamak için yalnızca abone olunan kanallar modunu kapatın.

**Abone olunmayan kanallar görünmeye devam ediyor**

Kart kanal kimliği sunmuyor veya sistem kanalı izin listesinde bulunuyor olabilir.

**Kaydırdıktan sonra filtreleme duruyor**

YouTube yeni yüklenen kartlar için kullanılan renderer'ı değiştirmiş olabilir. MutationObserver ve kanal çıkarma mantığını yeniden kontrol edin.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Abonelikleri eşitle ve önerilere dön. Abone olunan kanalı, abone olunmayan kanalı ve varsa tanımlanan istisnayı ayrı ayrı kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen davranışı açıklar. Her YouTube akış renderer'ının veya abonelik hesabının canlı ortamda doğrulandığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Depolama anahtarlarını ve abonelik kayıt yapısını tutarlı tutun.
- Görünen ad eşleştirmesi yerine kanal kimliklerini tercih edin.
- Sistem kanalı istisnalarını gözden geçirin.
- İlk senkronizasyonu akış filtrelemesinden ayrı test edin.
- Ana sayfa ve öneri alanlarını ayrı doğrulayın.
- Desteklenen akışlar veya senkronizasyon davranışı değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş abonelik senkronizasyonu ve yalnızca abone olunan kanallar öneri filtresi. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./YouTube-Subscription-Only-Recommendations.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./YouTube-Subscription-Only-Recommendations.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
