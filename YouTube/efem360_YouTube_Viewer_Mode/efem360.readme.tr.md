<div align="center">

# ✦ efem360 YouTube İzleyici Modu

**Seçili YouTube Studio, Yükle ve Oluştur kısayollarını gezinme veya hesap izinlerine müdahale etmeden yerel olarak gizleyen userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js)
[![Lisans](https://img.shields.io/badge/License-GPL--3.0-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360.readme.md)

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
  - [Gizlenen Arayüz Öğeleri](#chapter-implementation-1)
  - [Doğrudan Rota İşleme](#chapter-implementation-2)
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

YouTube arayüzünde Studio, Yükle ve Oluştur gibi içerik üreticisine yönelik girişler bulunabilir. Yalnızca içerik izlemek ve gezinmek isteyen kullanıcılar bu kontrolleri gizlemeyi tercih edebilir.

efem360 YouTube İzleyici Modu, seçili içerik üretici bağlantılarını ve kontrollerini yerel olarak gizler; doğrudan gezinmeyi yönlendirmez.

Bu işlem tarayıcıda uygulanan bir arayüz kısıtlamasıdır. Hesabın içerik üretici izinlerini kaldırmaz veya YouTube'daki kullanıcı rolünü değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Hedefi `/studio`, `/upload` veya `/create` ile başlayan bağlantıları gizler.
- İçerik üretici etiketleri için seçili aria-label, title ve görünür metin değerlerini kontrol eder.
- Eşleşen öğeleri gizlemek için CSS sınıfı kullanır.
- İlk sayfayı tarar.
- MutationObserver ile sonradan eklenen öğeleri izler.
- İçerik üretici rotalarına doğrudan ziyaretleri yönlendirmez veya kısıtlamaz.
- Harici API veya kalıcı depolama gerektirmez.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Oturum açıkken YouTube’u aç ve içerik üretici girişlerini karşılaştır.
2. **Beklenen sonuç.** Hedeflenen üretici kontrolleri gizlenir, normal izleme kullanılabilir kalır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Gizlenen Arayüz Öğeleri

Kaynak kodu bağlantıları ve seçili öğeleri şu ifadeler açısından kontrol eder:

- Studio rotaları.
- Yükleme rotaları.
- Oluşturma rotaları.
- Geniş kelime eşleşmesi yerine İngilizce ve Türkçe üretici kontrol etiketlerini tam eşleştirir.

Eşleşme etkileşimli kontrollerle sınırlıdır; normal video bağlantıları başlıkları nedeniyle gizlenmez.

<a id="chapter-implementation-2"></a>

### Doğrudan Rota İşleme

Script şu adresleri hedefleyen üretici kısayollarını tanır:

- `/studio`
- `/upload`
- `/create`

Bu bağlantılar görsel olarak gizlenir. Adresleri elle açmak yönlendirilmez.

Script Studio/yükleme işlevlerini, hesap izinlerini veya sunucu erişimini değiştirmez.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Script tarafından işaretlenen öğeleri gizleyen CSS sınıfını ekler.
3. Geçerli sayfayı eşleşen bağlantı ve etiketler için tarar.
4. Eşleşen öğelere gizleme sınıfı uygular.
5. MutationObserver sonradan eklenen öğeleri tarar.
6. href, title veya aria-label değişimlerini yeniden kontrol eder; artık eşleşmeyen kontrolleri geri gösterir.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.1` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube İzleyici Modu` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Viewer_Mode` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `a[href]`, `button`, `[role="button"]`, `[role="menuitem"]`, `yt-icon-button`.

#### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı depolama çağrısı bulunmadı.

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
- Ağ isteği başlatılmaz.
- Kullanıcı tercihi saklanmaz.
- Script bağlantı hedeflerini ve seçili sayfa etiketlerini okuyarak eşleşen öğeleri gizler.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript `www.youtube.com` alan adını hedefler.

YouTube'un mevcut bağlantı rotalarına, aria-label/title niteliklerine ve görünür metinlerine bağlıdır. İçerik üretici arayüzü ifadeleri veya gezinme yapısını değiştirebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Metin eşleşmesi:** Tam İngilizce/Türkçe üretici kontrol etiketleri diğer dil veya değiştirilen YouTube etiketlerini kaçırabilir.
2. **Rota kapsamı:** Yalnızca üretici kısayolları gizlenir; yönlendirme veya erişim kısıtlaması yoktur.
3. **DOM bağımlılığı:** YouTube bağlantı yapılarını veya etiketleri değiştirebilir.
4. **Yalnızca tarayıcı tarafı:** Script hesap izinlerini veya sunucu tarafı erişimi değiştirmez.
5. **Ayar paneli yoktur:** Mevcut sürüm izin listesi veya kontrol bazlı yapılandırma sunmaz.
6. **Kalıcı tercih yoktur:** Kullanıcı ayarı saklanmaz.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**İçerik üretici bağlantıları görünmeye devam ediyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Bağlantı hedefini, aria-label, title ve görünür metni kontrol edin.
- YouTube'un içerik üretici gezinme öğelerini değiştirip değiştirmediğini inceleyin.

**İlgisiz bir öğe gizleniyor**

Bağlantı hedefini veya tam kontrol etiketini inceleyin; ilgisiz gizleme görülürse sorun bildirin.

**Studio rotasına doğrudan geçiş çalışıyor**

Bu beklenen davranıştır: İzleyici Modu yerel görünüm tercihidir, erişim kısıtlaması değildir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Oturum açıkken YouTube’u aç ve içerik üretici girişlerini karşılaştır. Hedeflenen üretici kontrolleri gizlenir, normal izleme kullanılabilir kalır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarıdır. 1.0.1 kaynak sözdizimi ve dar kapsamlı sahte kontrol eşleştirme denemeleri başarılı; yeni canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve davranışı açıklar. Her YouTube hesabında, dilinde veya gezinme durumunda canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Üretici kısayolu eşleşme mantığını açık tutun.
- İlgisiz kontrolleri gizlememek için tam metin eşleşmesini denetleyin.
- YouTube arayüz güncellemelerinden sonra içerik üretici bağlantı seçicilerini yeniden kontrol edin.
- Elle gezinme ve hesap işlevlerini koruyun.
- Rota kapsamı veya eşleştirme anahtar kelimeleri değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Üretici eşleştirmesi daraltıldı; elle gezinme korundu, yeniden kullanılan kontroller geri gösteriliyor ve GPL-3.0-only belirtildi. |
| 1.0.0 | İlk belgelenmiş izleyici modu filtreleme ve içerik üretici rotası yönlendirmesi. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0-only kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
