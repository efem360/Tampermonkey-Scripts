<div align="center">

# ✦ efem360 YouTube Premium Logo

**Oturum açmış kullanıcılar için standart YouTube logo çizimini Premium tarzı SVG görünümüyle değiştiren görsel userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Premium-Logo.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Oturum Açma Durumunun İşlenmesi](#chapter-implementation-1)
  - [Çalışma Şekli](#chapter-implementation-2)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-3)
  - [Kaynak Kod Düzeyinde Teknik Başvuru](#chapter-implementation-4)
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

YouTube logosu standart ve Premium markalama biçimlerinde farklı görsel tasarımlar kullanır. Bu userscript, sayfa kullanıcının oturum açtığını gösterdiğinde logo çizimini Premium tarzı görünümle değiştirir.

Bu yalnızca görsel bir değişikliktir. YouTube Premium aboneliği sağlamaz, reklamları kaldırmaz, Premium oynatma özelliklerinin kilidini açmaz ve hesap haklarını değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Logo gözlemcisini başlatmadan önce YouTube sayfa yükleme olayını bekler.
- Mevcut YouTube logo SVG öğesini bulur.
- Görünür hesap/oturum durumunu kontrol eder.
- Oturum açmış kullanıcılar için logo SVG çizimini değiştirir.
- Sayfada oturum açma bağlantısı varsa Premium tarzı logoyu uygulamaz.
- YouTube tarafından yeniden oluşturulan logo öğelerini MutationObserver ile takip eder.
- Ayar paneli veya kalıcı depolama gerektirmez.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Premium-Logo.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Oturum açıkken YouTube’u aç ve üst çubuk logosunu karşılaştır.
2. **Beklenen sonuç.** Hedeflenen logo değişir, hesap hakları aynı kalır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Oturum Açma Durumunun İşlenmesi

Script, değişikliği uygulamadan önce sayfanın hesap/avatar durumunu kontrol eder.

Oturum açma bağlantısı algılanırsa logo değişikliğini atlar. Böylece oturum kapalı görünen sayfaya Premium tarzı logo uygulanması önlenir.

Algılama, YouTube'un mevcut hesap ve logo işaretlemesine bağlıdır.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript YouTube sayfasında çalışır.
2. Window load olayını bekler.
3. Logo SVG öğesini bulur.
4. Sayfanın oturum açılmış görünüp görünmediğini kontrol eder.
5. Oturum koşulu sağlanırsa ilgili SVG çizimini değiştirir.
6. MutationObserver, YouTube'un yeniden oluşturduğu logo öğelerini izler ve gerektiğinde görsel değişikliği tekrar uygular.

Script sayfanın logo işaretlemesini değiştirir; hesap veya abonelik verisini değiştirmez.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Premium Logo` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Premium_Logo` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setTimeout`, `trustedTypes`

Örnek DOM seçicileri: `svg`, `ytd-logo`, `ytd-logo > yt-icon > span > div`, `#avatar-btn`

#### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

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

### Trusted Types Notu

Mevcut kaynak kodu, tarayıcı ilgili API'yi sunduğunda ve varsayılan politika bulunmadığında geçişe izin veren bir Trusted Types varsayılan politikası oluşturur.

Bu, kaynakta bulunan bir uyumluluk önlemidir; Premium logo özelliğinin gereği değildir. Geçişe izin veren bir politika sayfanın Trusted Types koruma düzeyini etkileyebilir. Sıkı Trusted Types korumasına dayanan ortamlarda bu davranışı etkinleştirmeden önce inceleyin.

<a id="chapter-privacy-2"></a>

### Gizlilik ve Veri İşleme

- Hesap kimlik bilgileri toplanmaz.
- Harici servisle iletişim kurulmaz.
- Ağ isteği başlatılmaz.
- Hesap veya abonelik ayarı değiştirilmez.
- Script görsel logo değişikliğini uygulamak için sayfa durumunu okur.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script `www.youtube.com` alan adını hedefler ve mevcut logo SVG'sine, hesap/avatar göstergelerine ve oturum açma bağlantısı yapısına bağlıdır.

YouTube logo renderer'ını veya hesap kontrollerini değiştirebilir. Bu değişiklikler logo dönüşümünün uygulanmasını engelleyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Yalnızca görsel:** Premium erişimi sağlamaz.
2. **Oturum koşulu:** Oturum açma bağlantısı algılandığında değişiklik atlanır.
3. **Seçici bağımlılığı:** Logo ve hesap seçicileri değişebilir.
4. **Abonelik kontrolü yoktur:** Script oturum açılmış hesabın gerçekten Premium sahibi olup olmadığını doğrulamaz.
5. **Trusted Types davranışı:** Geçiş politikası korumayı zayıflatabilir ve incelenmelidir.
6. **Yapılandırma yoktur:** Mevcut sürüm ayar paneli sunmaz.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Logo değişmiyor**

- Userscript'in etkin olduğunu doğrulayın.
- Oturum açıkken YouTube'u yenileyin.
- Geçerli sayfanın beklenen logo SVG'sini ve hesap durumunu sunduğunu kontrol edin.
- YouTube'un logo işaretlemesini değiştirip değiştirmediğini inceleyin.

**Oturum kapalıyken logo değişiyor**

Oturum durumu seçicisini ve geçerli sayfanın hesap kontrollerini inceleyin. Oturum açma bağlantısı bulunduğunda değişikliğin atlanması amaçlanır.

**Logo tekrar eski hâline dönüyor**

YouTube logo öğesini yeniden oluşturmuş olabilir. Gözlemcinin değişikliği algılaması gerekir; işaretleme değişmişse seçicinin güncellenmesi gerekebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Oturum açıkken YouTube’u aç ve üst çubuk logosunu karşılaştır. Hedeflenen logo değişir, hesap hakları aynı kalır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan uygulamayı açıklar. Her YouTube hesap durumu veya sayfa düzeninde canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Görsel markalama değişikliğini gerçek Premium işlevlerinden ayrı tutun.
- Oturum açık/kapalı algılamasını yeniden kontrol edin.
- SVG değişimini YouTube'un güncel logo renderer'ında doğrulayın.
- Trusted Types politikasını logo mantığından ayrı inceleyin.
- Yalnızca görsel özellik için hesap veya ağ izni eklemeyin.
- Logo çizimi veya algılama davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Oturum açılmış YouTube sayfaları için ilk belgelenmiş Premium tarzı logo değişimi. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Premium-Logo.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Kaynakta Simple YouTube Age Restriction Bypass projesine atfedilen bir Trusted Types uyumluluk kodu bulunur. Geçerli bildirimler için kaynak dosyayı ve depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Premium-Logo.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
