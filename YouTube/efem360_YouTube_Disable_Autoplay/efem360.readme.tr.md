<div align="center">

# ✦ efem360 YouTube Otomatik Oynatmayı Kapat

**Oynatma listelerinde, kanal tanıtımlarında, ana sayfa önizlemelerinde ve Shorts içeriklerinde otomatik oynatmayı önlemeye çalışan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360.readme.md)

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
  - [Desteklenen Bağlamlar](#chapter-implementation-1)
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

YouTube; oynatma listesi geçişleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts gibi çeşitli bağlamlarda otomatik oynatmayı başlatabilir.

efem360 YouTube Otomatik Oynatmayı Kapat, desteklenen oynatıcı ve önizleme öğelerini izleyerek açık kullanıcı eylemi olmadan başlamalarını önlemeye çalışır.

Script evrensel bir tarayıcı otomatik oynatma engelleyicisi değildir. Davranışı kaynak kodunun kapsadığı YouTube sayfa öğeleri ve oynatma yollarıyla sınırlıdır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Oynatma listesi otomatik oynatma davranışını hedefler.
- Kanal tanıtım videolarını hedefler.
- Ana sayfa video önizlemelerini hedefler.
- Shorts otomatik oynatma davranışını hedefler.
- Dinamik olarak eklenen sayfa öğelerini algılar.
- Yeni öğeleri işlemek için asenkron seçici yönetimi ve MutationObserver kullanır.
- Standart masaüstü YouTube alan adında çalışır.
- Ayar paneli veya harici servis gerektirmez.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Greasy Fork kurulumu yayın kanalını kullanır. GitHub `greasyfork-stable` dalında yayın kaynakları bulunur; geliştirme dalı güncelleme kanalı değildir. Yönetici güncellemeleri kurulum kaynağına göre yönetir.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Desteklenen bir önizlemeyi ve oynatma listesi geçişini dene, sonra oynatmayı elle başlat.
2. **Beklenen sonuç.** Otomatik davranışı karşılaştır ve elle oynatmanın kullanılabildiğini kontrol et.


---

Oynatma listesi denetimi kapalı başlar; otomatik liste ilerlemesine izin vermek için düğmeye tıkla. Shorts işleyicisi keşfedilen videonun döngüsünü kapatır; tüm Shorts otomatik oynatma veya ilerlemeyi engellemez. Ana sayfa işleyicisi keşfedilen önizleme öğesini kaldırır; kanal tanıtımı işleyicisi yakaladığı ilk oynatma olayını duraklatır. YouTube arayüz değişiklikleri kapsamı etkileyebilir.

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Desteklenen Bağlamlar

Mevcut userscript açıklaması şu senaryoları tanımlar:

- Oynatma listesi videoları.
- Kanal tanıtım videoları.
- Ana sayfa önizlemeleri.
- Shorts videoları.

Diğer video oynatma bağlamları mevcut uygulama tarafından kapsanmıyor olabilir.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

Script YouTube'un document-idle aşamasından sonra başlar ve eşleşen öğeler için gözlemci kurar.

İlgili öğeler sayfaya eklendiğinde gözlemci bunları yapılandırılmış seçicilere göre kontrol eder ve ilgili işleme mantığını çağırır.

YouTube tam sayfa yenilemesi olmadan kaydırma ve gezinme sırasında sayfa öğelerini sık sık değiştirdiği veya eklediği için bu yaklaşım gereklidir.

Script desteklenen otomatik oynatma yollarını önlemeye çalışır. Video öğesini kaldırmaz veya tarayıcının medya motorunu devre dışı bırakmaz.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.1` |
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
| Script adı | `efem360 YouTube Otomatik Oynatmayı Kapat` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Disable_Autoplay` |
| Güncelleme adresi | Belirtilmemiş; kurulum kaynağı yönetir |
| İndirme adresi | Belirtilmemiş; kurulum kaynağı yönetir |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `#playlist-actions #end-actions #flexible-item-buttons`, `ytd-channel-video-player-renderer`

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
- Oynatma geçmişi veya tercih saklanmaz.
- YouTube sayfa öğeleri tarayıcı içinde yerel olarak gözlemlenir ve işlenir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler `www.youtube.com` alan adını hedefler. Script YouTube'un mevcut oynatıcı, önizleme, oynatma listesi ve Shorts DOM yapılarına bağlıdır.

YouTube dinamik bir tek sayfa uygulaması olduğundan ilgili öğeler ilk sayfa yüklemesinden sonra değiştirilebilir. Gözlemci bu değişiklikleri de işlemeyi amaçlar.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Senaryo odaklı:** Yalnızca kaynak kodunun kapsadığı otomatik oynatma yolları ele alınır.
2. **Site değişiklikleri:** YouTube oynatıcı niteliklerini, önizleme renderer'larını ve Shorts davranışını değiştirebilir.
3. **Genel engelleyici değildir:** Diğer web siteleri ve ilgisiz medya öğeleri kapsam dışındadır.
4. **Kullanıcı başlatmalı oynatma:** Script otomatik başlamayı önlemeyi amaçlar; kullanıcı eylemiyle başlatılan normal oynatmayı kapatmaz.
5. **Ayar paneli yoktur:** Mevcut sürüm bağlam bazında aç/kapat ayarı sunmaz.
6. **Tam kapsam garantisi yoktur:** YouTube'un yeni otomatik oynatma yolları tanınmayabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Önizleme hâlâ otomatik başlıyor**

- Scriptin etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Önizlemenin mevcut seçicilerin kapsamadığı renderer veya öğe kullanıp kullanmadığını kontrol edin.

**Oynatma listesi videoları ilerlemeye devam ediyor**

Script her oynatma listesi/oynatıcı durumunu kapsamayabilir. YouTube'un oynatma listesi otomatik oynatma kontrolünü veya oynatıcı başlatma davranışını değiştirip değiştirmediğini inceleyin.

**Shorts otomatik ilerlemeye veya oynatmaya devam ediyor**

YouTube Shorts renderer'ını veya oynatma yaşam döngüsünü değiştirmiş olabilir. Mevcut kaynak seçicilerini ve gözlemci davranışını yeniden kontrol edin.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Desteklenen bir önizlemeyi ve oynatma listesi geçişini dene, sonra oynatmayı elle başlat. Otomatik davranışı karşılaştır ve elle oynatmanın kullanılabildiğini kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Yayın adayı JavaScript sözdizimi denetimini geçti; yeni canlı site veya yönetici kabul testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve tanımlanan kapsamı açıklar. Her otomatik oynatma senaryosunun veya YouTube sayfa türünün canlı test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Desteklenen otomatik oynatma senaryolarını açıkça tanımlayın.
- Tek bir oynatıcı seçicisinin tüm alanları kapsadığını varsaymak yerine her senaryoyu ayrı doğrulayın.
- YouTube DOM değişikliklerinden sonra asenkron öğe keşfini yeniden kontrol edin.
- Açıkça amaçlanmadıkça kullanıcı tarafından başlatılan normal oynatmayı değiştirmeyin.
- Yeni otomatik oynatma bağlamları eklendiğinde veya kaldırıldığında bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Klasik betikte asenkron başlatma, geciken öğelerin bağımsız keşfi ve yerel liste düğmelerini koruyan kontrol ekleme; yayın meta verileri güncellendi. |
| 1.0.0 | Oynatma listesi, kanal tanıtımı, ana sayfa önizlemesi ve Shorts otomatik oynatma yolları için ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. GPL-3.0-only ile lisanslanmıştır; depo lisansını ve meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
