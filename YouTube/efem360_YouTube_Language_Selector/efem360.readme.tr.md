<div align="center">

# ✦ efem360 YouTube Dil Seçimi

**YouTube'un `hl` tercihini geçerli URL ve `PREF` çerezi üzerinde güncelleyen, istem tabanlı bir userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Language-Selector.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Desteklenen Dil Kodları](#chapter-implementation-1)
  - [Çalışma Şekli](#chapter-implementation-2)
  - [Dil ve Ülke Tercihi](#chapter-implementation-3)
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

YouTube, arayüz dili tercihini `hl` parametresi üzerinden sunar. Bu userscript küçük bir istem tabanlı seçici sağlar ve seçilen dil kodunu geçerli URL'ye ve YouTube `PREF` çerezine uygular.

Script arayüz dili tercihini değiştirir. Ülke/bölge tercihini, video ses dilini, altyazı parçasını veya içerik üreticisinin sağladığı metinlerin dilini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Language-Selector.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Farklı bir arayüz dili seç ve YouTube’u yeniden aç.
2. **Beklenen sonuç.** hl tercihini ve arayüz etiketlerinin dilini kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Desteklenen Dil Kodları

Mevcut kaynak kodu şu seçenekleri tanımlar:

| Kod | Dil |
|---|---|
| `tr` | Türkçe |
| `en` | İngilizce |
| `de` | Almanca |
| `fr` | Fransızca |
| `es` | İspanyolca |
| `it` | İtalyanca |
| `pt-BR` | Portekizce (Brezilya) |
| `ru` | Rusça |
| `ja` | Japonca |
| `ko` | Korece |
| `ar` | Arapça |
| `zh-CN` | Basitleştirilmiş Çince |

Mevcut istem akışında yalnızca bu listedeki kodlar kabul edilir.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript YouTube sayfasında çalışır.
2. Desteklenen dil kodlarını içeren bir istem gösterir.
3. Varsayılan seçim `tr` değeridir.
4. Giriş iptal edilir, boş bırakılır veya listede bulunmazsa script tercihi değiştirmeden durur.
5. Geçerli kod için geçerli URL üzerindeki `hl` sorgu parametresini ayarlar.
6. Mevcut `PREF` çerezini okur ve diğer anahtar/değer kayıtlarını korur.
7. Çerez içindeki `hl` değerini günceller.
8. Çerezi bir yıllık azami yaşla `.youtube.com` alan adı için yazar ve güncellenmiş URL'ye yönlendirir.

<a id="chapter-implementation-3"></a>

### Dil ve Ülke Tercihi

Script arayüz dili tercihini değiştirir:

- `hl`, YouTube arayüz dilini kontrol eder.
- `gl`, ülke/bölge tercihini kontrol eder.

`hl` değerinin değiştirilmesi başka dilde sunulan video başlıklarını, açıklamaları, yorumları, sesi veya altyazıları çevirmez. Bunlar ayrı içerik ve oynatma ayarlarıdır.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı tercih | YouTube `PREF` çerezi |
| URL tercihi | `hl` |

Script yerel tarayıcı URL ve çerez API'lerini kullanır. Tampermonkey GM API izni gerektirmez.

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Dil Seçimi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Language_Selector` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `document.cookie`

Örnek DOM seçicileri: Sabit DOM seçicisi bulunmadı.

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

### Gizlilik ve Veri İşleme

- Seçilen dil kodu YouTube `PREF` çerezine yazılır.
- Aynı kod geçerli YouTube URL'sine `hl` olarak eklenir.
- Seçim projeye ait bir sunucuya gönderilmez.
- Hesap bilgisi toplanmaz.
- Harici çeviri servisi kullanılmaz.

YouTube tercihi kendi hizmet davranışı ve politikaları doğrultusunda işler.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler `www.youtube.com` alan adını hedefler. Çerez `.youtube.com` alan adı için yazılır.

Script, YouTube'un `hl` URL parametresini ve `PREF` çerez biçimini tanımaya devam etmesine bağlıdır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Sabit dil listesi:** Yalnızca kaynak kodundaki kodlar kabul edilir.
2. **İstem arayüzü:** Mevcut sürüm tarayıcının yerel istemini kullanır.
3. **Yalnızca arayüz:** Video içeriğini, sesi, yorumları veya altyazıları çevirmez.
4. **Ülke ayrıdır:** YouTube'un `gl` bölge tercihini değiştirmez.
5. **Çerez davranışı:** Tarayıcı çerez kısıtlamaları tercihin kalıcılığını etkileyebilir.
6. **Dil kapsamı garantisi yoktur:** Bazı YouTube alanları veya üçüncü taraf içerikleri başka dilde kalabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**İstem görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Standart bir YouTube sayfasını yenileyin.
- Başka bir eklentinin yerel istemleri engelleyip engellemediğini kontrol edin.

**Dil kodu reddediliyor**

Desteklenen dil tablosundaki kodlardan birini aynen kullanın. `pt-BR` ve `zh-CN` değerlerindeki büyük/küçük harf ve tire kullanımına dikkat edin.

**Arayüz dili değişmiyor**

- YouTube'un güncellenmiş URL'yi kabul edip etmediğini kontrol edin.
- `PREF` çerezini inceleyin.
- Script yönlendirme yaptıktan sonra sayfayı yenileyin.
- Bazı içeriklerin özgün dilinde sunulduğunu ve bu script tarafından çevrilmediğini unutmayın.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Farklı bir arayüz dili seç ve YouTube’u yeniden aç. hl tercihini ve arayüz etiketlerinin dilini kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak kodunu ve meta verileri açıklar. Listelenen her dilin veya her YouTube arayüz alanının canlı ortamda test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Desteklenen dil listesini istem ve belge arasında eş zamanlı tutun.
- Mevcut `PREF` çerezindeki ilgisiz kayıtları koruyun.
- `hl` değerini `gl` ülke tercihinden ayrı tutun.
- YouTube değişikliklerinden sonra çerez alan adı ve gezinme davranışını yeniden kontrol edin.
- Dil kodları veya kalıcılık davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İstem, `hl` URL parametresi ve YouTube `PREF` çerezini kullanan ilk belgelenmiş dil seçici. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Language-Selector.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Language-Selector.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
