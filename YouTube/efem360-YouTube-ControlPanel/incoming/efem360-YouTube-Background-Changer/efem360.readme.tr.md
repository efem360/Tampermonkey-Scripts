<div align="center">

# ✦ efem360 YouTube Arka Plan Değiştirici

**Desteklenen YouTube sayfalarına sabit arka plan görseli ve koyu/mavi görsel stil uygulayan CSS userscript'i.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Background-Changer.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Arka Plan Görselinin Kaynağı](#chapter-implementation-1)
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

efem360 YouTube Arka Plan Değiştirici, sabit arka plan görseli ve seçili arayüz alanlarına koyu/mavi renk düzeni uygulayarak YouTube'un görsel görünümünü değiştirir.

Mevcut kaynak `i.hizliresim.com` üzerinde barındırılan uzak bir görsel kullanır ve sayfa arka planı, uygulama yüzeyleri, kenarlıklar ve vurgu renkleri için CSS kuralları ekler.

Bu görsel bir temadır. YouTube oynatımını, önerileri, hesap ayarlarını veya içerik verilerini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Sabit tam sayfa arka plan görseli uygular.
- Alanı kaplayacak arka plan düzeni kullanır.
- Seçili YouTube kapsayıcılarına koyu yüzey uygular.
- Seçili arayüz öğelerine mavi vurgu stili ekler.
- Video veya hesap verisini değiştirmek yerine CSS enjeksiyonu kullanır.
- Userscript yöneticisi depolaması veya yapılandırma paneli gerektirmez.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `*://youtube.com/*`, `*://*.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Background-Changer.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Stil betiği açıkken ve kapalıyken aynı YouTube sayfasını karşılaştır.
2. **Beklenen sonuç.** Arka planı, koyu renk düzenini ve oynatıcı vurgularını kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Arka Plan Görselinin Kaynağı

Mevcut kaynak kodu şu adresteki görsele başvurur:

`https://i.hizliresim.com/qp4gsji.png`

Görsel userscript dosyasına gömülü değildir. İlgili arka plan stili görüntülendiğinde tarayıcı görseli harici sunucudan ister.

Görsel barındırma servisi dosyayı kaldırır veya değiştirirse arka plan görünmeyebilir.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Bir style öğesi oluşturur.
3. Sayfa arka planı ve seçili YouTube arayüz kapsayıcıları için CSS ekler.
4. Tarayıcı referans verilen görseli harici sunucudan yükler.
5. CSS eşleşen öğelere koyu/mavi stili uygular.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici görsel sunucusu | `i.hizliresim.com` |
| Kalıcı depolama | Yok |
| Lisans | GPL-3.0 |

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Youtube Arka Planı Değiştir` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://youtube.com/*`<br>`*://*.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: Ek bir API kalıbı bulunmadı.

Kaynakta tanımlanan örnek DOM seçicileri: Sabit DOM seçicisi bulunmadı.

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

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

### Gizlilik ve Harici İstekler

- Script hesap bilgisi toplamaz.
- YouTube verilerini efem360 sunucusuna göndermez.
- Tarayıcı arka plan görselini harici görsel sunucusundan ister.
- Görsel sunucusu, görsel yüklemesine ait normal istek meta verilerini alabilir.
- Script kullanıcı tarafından seçilen görseli veya hesap verisini yüklemez.

Harici görsel bağımlılığı YouTube'dan ve efem360 deposundan ayrıdır.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script YouTube masaüstü web sayfalarını hedefler ve mevcut sayfa kapsayıcılarına ve CSS davranışına bağlıdır.

YouTube arka plan yüzeylerini, katman bağlamlarını veya sınıf adlarını değiştirebilir. Site güncellemesinden sonra bir stil seçicisi eşleşmeyi bırakabilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Harici görsel bağımlılığı:** Arka plan görseli depo dışında barındırılır.
2. **Yerel görsel seçici yoktur:** Mevcut sürüm sabit görsel URL'si kullanır.
3. **CSS bağımlılığı:** YouTube stil sayfasının hedeflediği öğeleri ve sınıfları değiştirebilir.
4. **Kontrast:** Koyu arka plan ve mavi vurgular bazı alanlarda metin veya kontrol kontrastını etkileyebilir.
5. **Ayar paneli yoktur:** Mevcut sürüm görsel veya renk kontrolü sunmaz.
6. **Yalnızca görsel:** YouTube işlevlerini veya hesap durumunu değiştirmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Arka plan görseli yüklenmiyor**

- Harici görsel URL'sinin hâlâ kullanılabilir olduğunu kontrol edin.
- Görsel isteğine ait tarayıcı ağ hatalarını inceleyin.
- Userscript'in etkin olduğunu ve sayfanın yenilendiğini doğrulayın.

**Bazı sayfa alanları varsayılan arka planda kalıyor**

CSS seçili kapsayıcıları hedefler. YouTube yeni kapsayıcı eklemiş veya sınıfları değiştirmiş olabilir.

**Metin veya kontroller zor okunuyor**

Varsayılan YouTube stiline dönmek için userscript'i devre dışı bırakın. Mevcut sürüm kontrast kontrolü sunmaz.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Stil betiği açıkken ve kapalıyken aynı YouTube sayfasını karşılaştır. Arka planı, koyu renk düzenini ve oynatıcı vurgularını kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve CSS davranışını açıklar. Harici görsel sunucusunun sürekli kullanılabilir olacağı veya tüm YouTube düzenlerinde canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Harici görsel hedefini belgede açık tutun.
- Uzun süreli kullanılabilirlik gerekiyorsa depo tarafından kontrol edilen veya yerel bir görsel varlığını tercih edin.
- CSS kurallarını amaçlanan YouTube kapsayıcılarıyla sınırlı tutun.
- Stil değişikliklerinden sonra kontrastı ve odak görünürlüğünü kontrol edin.
- Temel kontrolleri örten genel kurallardan kaçının.
- Görsel kaynağı veya tema kuralları değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş sabit arka plan ve koyu/mavi YouTube stili. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Background-Changer.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Background-Changer.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
