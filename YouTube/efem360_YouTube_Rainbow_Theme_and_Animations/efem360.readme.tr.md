<div align="center">

# ✦ efem360 YouTube Gökkuşağı Teması ve Animasyonlar

**YouTube oynatıcı kontrolleri, düğmeler, simgeler ve küçük resimlerin seçili bölümlerine animasyonlu gökkuşağı geçişleri ve etkileşim efektleri ekleyen CSS odaklı userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Görsel Alanlar](#chapter-implementation-1)
  - [Animasyon ve Hareket](#chapter-implementation-2)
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

efem360 YouTube Gökkuşağı Teması ve Animasyonlar, YouTube arayüzünün seçili bölümlerine renkli bir görsel stil uygular.

Stil sayfası oynatıcı kontrollerini, düğmeleri, simgeleri, küçük resimleri ve Beğen ile ilişkili alanları hedefler. Gökkuşağı görünümü oluşturmak için animasyonlu geçişler ve renk gradyanları kullanır.

Script görsel özelleştirmedir. Video oynatımını, hesap işlemlerini, önerileri veya YouTube verilerini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen oynatıcı kontrollerine animasyonlu gökkuşağı renk geçişleri ekler.
- Seçili düğme ve simgelere gökkuşağı stili uygular.
- Küçük resim büyütme efektleri ekler.
- Beğen alanında görsel animasyonlar uygular.
- Geçiş zamanlaması için CSS özel değişkenleri kullanır.
- Stilleri document-start aşamasında uygular.
- Entegre proje uygulamasında azaltılmış hareket desteği içerir.
- Harici API veya kalıcı ayar gerektirmez.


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

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Rainbow-Theme-and-Animations.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Hareket azaltma tercihi açıkken ve kapalıyken oynatıcı renklerini ve animasyonlarını incele.
2. **Beklenen sonuç.** Hangi görsel efektlerin bu tercihe uyduğunu kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Görsel Alanlar

Kaynak stil sayfası YouTube arayüzündeki seçili alanlar için kurallar tanımlar:

- Oynatıcı ilerleme ve kontrol çubuğu öğeleri.
- Oynatıcı düğmeleri ve simgeleri.
- Video küçük resimleri.
- Beğen kontrolleri ve etkileşim alanları.
- Seçili sayfa arayüzü öğeleri.

Etkilenen öğelerin kesin listesi mevcut kaynak dosyasındaki seçicilere bağlıdır.

<a id="chapter-implementation-2"></a>

### Animasyon ve Hareket

Stil sayfası CSS özel değişkenleri üzerinden geçiş süresi ve easing fonksiyonu tanımlar.

Entegre uygulamada ayrıca `prefers-reduced-motion` kuralı bulunur. Böylece işletim sistemi/tarayıcı düzeyinde azaltılmış hareket isteyen kullanıcıların aynı animasyon davranışını zorunlu olarak yaşaması önlenir.

Görünüm tarayıcının CSS desteğine ve YouTube'un mevcut oynatıcı işaretlemesine bağlıdır.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Hedeflenen YouTube seçicileri için CSS kurallarını tanımlar.
3. Stil sayfasını sayfaya ekler.
4. Tarayıcı görsel kuralları eşleşen öğelere uygular.
5. CSS geçişleri ve animasyonları yapılandırılmış özelliklere ve kullanıcının hareket tercihine göre çalışır.

Script görsel stil uygulamak için video verisi okumak veya harici servis çağırmak zorunda değildir.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü web alan adı desenleri |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Gökkuşağı Teması ve Animasyonlar` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://*.www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: Ek API kalıbı bulunmadı.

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

- Hesap bilgisi toplanmaz.
- Harici servisle iletişim kurulmaz.
- Script tarafından ağ isteği başlatılmaz.
- Kullanıcı tercihleri saklanmaz.
- Eşleşen YouTube sayfasına CSS eklenir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript YouTube web sayfalarını hedefler ve mevcut oynatıcı, düğme, simge ve küçük resim DOM yapılarına bağlıdır.

YouTube CSS sınıflarını ve renderer yapılarını zaman içinde değiştirir. Site güncellemesinden sonra bir seçici eşleşmeyi bırakabilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **CSS seçici bağımlılığı:** Görsel efektler YouTube'un mevcut sınıf ve öğe yapılarına bağlıdır.
2. **Yalnızca görsel davranış:** Script oynatımı, hesap durumunu veya önerileri değiştirmez.
3. **Performans:** Animasyonlu efektler bazı cihazlarda çizim yükünü artırabilir.
4. **Hareket tercihi:** Azaltılmış hareket davranışı, medya sorgusu ve etkin kaynak uygulamasının tarayıcı desteğine bağlıdır.
5. **Ayar paneli yoktur:** Mevcut bağımsız sürüm efekt bazında kontrol sunmaz.
6. **Duyarlı düzen farklılığı:** Efektler oynatıcı boyutuna ve ekran genişliğine göre farklı görünebilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Gökkuşağı stili görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Geçerli sayfanın hedeflenen oynatıcı ve düğme öğelerini kullandığını kontrol edin.
- YouTube'un seçicileri değiştirip değiştirmediğini inceleyin.

**Bazı kontroller biçimleniyor, bazıları biçimlenmiyor**

Stil sayfası belirli seçicileri hedefler. YouTube'un farklı alanları farklı renderer ve sınıflar kullanabilir.

**Animasyonlar performansı etkiliyor**

Destekleniyorsa tarayıcı veya işletim sistemi azaltılmış hareket tercihini kullanın ya da userscript'i devre dışı bırakın.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Hareket azaltma tercihi açıkken ve kapalıyken oynatıcı renklerini ve animasyonlarını incele. Hangi görsel efektlerin bu tercihe uyduğunu kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve stil yaklaşımını açıklar. Her YouTube sayfasında, tarayıcıda veya cihazda canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Stil sayfasını güncellerken:

- Görsel seçicileri amaçlanan YouTube öğeleriyle sınırlı tutun.
- Azaltılmış hareket desteğini koruyun.
- Odak çerçevelerini kaldıran veya klavye erişilebilirliğini bozan genel kurallardan kaçının.
- YouTube oynatıcı güncellemelerinden sonra geçiş ve animasyonları yeniden kontrol edin.
- Yeni görsel alanlar veya hareket kuralları eklendiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | YouTube arayüzünün seçili öğeleri için ilk belgelenmiş gökkuşağı teması ve animasyon stil sayfası. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Rainbow-Theme-and-Animations.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
