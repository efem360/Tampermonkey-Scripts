<div align="center">

# ✦ efem360 YouTube Yorum Sütunu ve Düzen Temizliği

**Masaüstü izleme sayfasında yorum alanını video sütunu ile öneriler arasına taşıyan; seçili tanıtım ve yardımcı arayüz öğelerini gizleyen userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Düzen Boyutları](#chapter-implementation-1)
  - [Sayfa Alanları](#chapter-implementation-2)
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

YouTube masaüstü izleme sayfasında yorumlar normalde ana video içeriğinin altında yer alır. İzleyici videoyu ve önerileri görünür tutarken yorumları okumak istediğinde bu yerleşim önemli miktarda kaydırma gerektirebilir.

efem360 YouTube Yorum Sütunu ve Düzen Temizliği, masaüstü izleme sayfasının düzenini değiştirerek yorum alanını ana video sütunu ile öneri sütunu arasındaki alana taşır.

Stil sayfası ayrıca görsel kalabalığı azaltmak için seçili tanıtım, kart ipucu, topluluk gönderisi ve öneri filtresi öğelerini gizler.

<a id="chapter-project-2"></a>

### Arşiv Kaynak Kopyası

Bu dizin, Comment Column and Layout Cleanup userscript'inin YouTube ControlPanel kaynak koleksiyonundaki kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür. Bu kopya kaynak karşılaştırması ve ControlPanel entegrasyon çalışmaları için saklanır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Yorum alanını videonun yanındaki ayrı bir sütuna taşır.
- Ana video ve öneri sütunlarını ayrı düzen alanları olarak korur.
- Yorum sütununu 380px olarak tanımlar.
- Sağ öneri sütununu 350px olarak tanımlar.
- Sütun aralığını 24px olarak belirler.
- Çok sütunlu düzeni en az 830px ekran genişliğinde uygular.
- Seçili tanıtım ve yardımcı kart öğelerini gizler.
- Seçili topluluk gönderisi ve öneri filtresi öğelerini gizler.
- Video veya yorum verisini değiştirmek yerine CSS düzen kuralları kullanır.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `*://www.youtube.com/*`, `*://*.www.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Yorum bulunan bir videoyu geniş pencerede aç, sonra pencereyi daralt.
2. **Beklenen sonuç.** Yorumların konumunu, önerilerle oynatıcıya erişimi kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Düzen Boyutları

Kaynak kodu şu CSS özel değişkenlerini tanımlar:

| Özellik | Değer |
|---|---|
| `--comment-column-width` | `380px` |
| `--right-column-width` | `350px` |
| `--column-spacing` | `24px` |
| Düzen eşiği | `830px` |

Yapılandırılmış eşik değerinin altında masaüstü çok sütun kuralları aynı şekilde uygulanmaz. Sonuç YouTube'un duyarlı düzenine bağlıdır.

<a id="chapter-implementation-2"></a>

### Sayfa Alanları

#### Ana Video Sütunu

Ana sütun video oynatıcıyı ve ilişkili meta verileri korur. Stil sayfası, ana içeriğin yorum ve öneri alanlarının yanında yer alabilmesi için genişlik sınırlarını düzenler.

#### Yorum Sütunu

Yorum kapsayıcısı ek sütuna taşınır. Amaç, yorum bölümünü tüm video alanının altına indirmeden yorumların okunabilmesidir.

#### Öneri Sütunu

Sağ taraftaki öneri alanı ayrı genişlik sınırını korur. Genişliği ve aralığı yorum sütunuyla birlikte düzenlenir.

#### Arayüz Temizliği

Stil sayfası hedeflenen kart ipuçları ve topluluk gönderisi alanları dâhil seçili tanıtım ve yardımcı öğeleri gizler. Kesin öğe listesi mevcut CSS seçicilerinde tanımlıdır.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Sütun genişlikleri ve aralıkları için CSS özel değişkenlerini tanımlar.
3. İzleme sayfasındaki ana ve video altı düzen kapsayıcılarını düzenler.
4. Yapılandırılmış ekran eşiğinde çok sütun kurallarını uygular.
5. Yorum alanını taşır ve seçili arayüz öğelerini CSS ile gizler.

Script yorumları getirmez, yorum metinlerini yeniden yazmaz ve öneri verilerini değiştirmez.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com` ve eşleşen alt alan adı deseni |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |
| Lisans | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yorum Sütunu ve Temizlik Düzeni` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://*.www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` |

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

### Gizlilik ve Veri İşleme

- Hesap bilgisi toplanmaz.
- Yorum veya öneri verisi iletilmez.
- Harici servisle iletişim kurulmaz.
- Stil sayfası tarafından ağ isteği başlatılmaz.
- Mevcut sayfa öğelerinin sunumu ve konumu değiştirilir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript YouTube masaüstü izleme sayfası için tasarlanmıştır. Çok sütunlu düzen en az 830px ekran genişliğini hedefler.

YouTube'un mevcut `#columns`, `#primary`, `#below`, yorum ve öneri yapılarına bağlıdır. Mobil düzenler ve gömülü oynatıcılar bu stil sayfasının hedefi değildir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Masaüstü düzeni:** Amaçlanan çok sütunlu deneyim masaüstü izleme sayfaları içindir.
2. **Eşik:** Ana sütun kuralları 830px ve üzerindeki genişliklerde uygulanır.
3. **DOM bağımlılığı:** YouTube izleme sayfası kapsayıcılarını değiştirebilir.
4. **CSS etkileşimi:** Diğer eklentiler veya özel stiller aynı düzen özelliklerini geçersiz kılabilir.
5. **Duyarlı davranış:** Dar pencerelerde bütün sütunlar için yeterli alan bulunmayabilir.
6. **Yalnızca görsel:** Script yorum veya öneri verilerini değiştirmez.
7. **Gizlenen içerik:** Bazı tanıtım veya topluluk öğeleri YouTube'dan silinmez, yalnızca gizlenir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Yorumlar videonun altında kalıyor**

- Userscript'in etkin olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- Ekran genişliğinin en az 830px olduğunu kontrol edin.
- YouTube'un yorum kapsayıcısını veya izleme sütunu kimliklerini değiştirip değiştirmediğini inceleyin.

**Sütunlar üst üste biniyor**

Düzen kullanılabilir ekran genişliğine ve tanımlı 380px/350px sütun boyutlarına bağlıdır. Diğer özel stiller de sonucu etkileyebilir.

**Tanıtım öğeleri görünmeye devam ediyor**

Temizlik yalnızca mevcut CSS seçicilerinin eşleştiği öğelere uygulanır. Yeni YouTube renderer'ı ek seçici gerektirebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Yorum bulunan bir videoyu geniş pencerede aç, sonra pencereyi daralt. Yorumların konumunu, önerilerle oynatıcıya erişimi kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut CSS kaynağını ve meta verileri açıklar. Her ekran boyutunda, tarayıcıda veya YouTube izleme sayfası varyantında canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Stil sayfasını güncellerken:

- Üç genişlik/aralık değişkenini düzen kurallarıyla eş zamanlı tutun.
- Düzen yeniden tasarlanmadıkça minimum ekran eşiğini koruyun.
- Temel oynatıcı kontrollerini veya erişilebilirlik öğelerini gizlemeyin.
- YouTube izleme sayfası değişikliklerinden sonra yorum kapsayıcısının konumunu yeniden kontrol edin.
- Gizlenen arayüz öğelerinin listesini seçiciler değiştiğinde güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş masaüstü yorum sütunu düzeni ve seçili arayüz temizliği. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 lisansı kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
