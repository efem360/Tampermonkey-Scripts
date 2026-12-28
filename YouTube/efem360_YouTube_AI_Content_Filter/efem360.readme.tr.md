<div align="center">

# ✦ efem360 YouTube Yapay Zekâ İçerik Filtresi

**YouTube'un sunduğu yapay zekâ açıklama etiketine göre desteklenen video ve Shorts kartlarını filtreleyen bir userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-AI-Content-Filter.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Filtreleme Modları](#chapter-implementation-1)
  - [Algılama Modeli](#chapter-implementation-2)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-3)
  - [Ayarlar ve Depolama](#chapter-implementation-4)
  - [Teknik Davranış](#chapter-implementation-5)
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

YouTube, yapay zekâ ile üretildiği veya değiştirildiği belirtilen içeriklerde "Yapay zekâ ile oluşturuldu" açıklaması gösterebilir. Bu userscript, YouTube'un sunduğu etiketi kullanarak desteklenen video ve Shorts kartlarına seçilen filtreleme modunu uygular.

Kullanılabilir modlar:

- Etiketli içerikleri gizle.
- Etiketli içerikleri soluklaştır.
- Yalnızca etiketli içerikleri göster.

Script; videonun karelerini, sesini, başlığını, açıklamasını veya içerik üreticisinin davranışını bağımsız olarak analiz ederek yapay zekâ üretimi olup olmadığını belirlemez. YouTube'un sayfa verilerinde ve arayüzünde sunduğu açıklama bilgisine dayanır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- YouTube içeriklerindeki desteklenen yapay zekâ açıklama etiketlerini algılar.
- Desteklenen video kartlarını filtreler.
- Desteklenen Shorts kartlarını filtreler.
- Gizleme modu sunar.
- Soluklaştırma modu sunar.
- Yalnızca etiketli içerikleri gösteren ters filtre modu sunar.
- Seçili modu userscript depolaması üzerinden saklar.
- Mod seçimi için Tampermonkey menü komutları sunar.
- Eşleşen içeriklerin stilini değiştirir; videonun kendisini değiştirmez.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_addStyle` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-AI-Content-Filter.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Yapay zekâ etiketli kartı etiketsiz kartla karşılaştır ve modu değiştir.
2. **Beklenen sonuç.** Tanınan etiketler seçilen filtre davranışını izler.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Filtreleme Modları

| Mod | Davranış |
|---|---|
| Gizle | Yapay zekâ açıklama etiketi taşıdığı algılanan kartları gizler. |
| Soluklaştır | Etiketli kartların görsel belirginliğini azaltır. |
| Yalnızca göster | Tanınan yapay zekâ etiketi bulunmayan içerikleri gizler. |

"Yalnızca göster" modu ters filtredir. YouTube'daki her yapay zekâ üretimi videonun bulunacağı anlamına gelmez; yalnızca sayfanın sunduğu ve scriptin tanıdığı etiketler kullanılır.

<a id="chapter-implementation-2"></a>

### Algılama Modeli

Kaynak kodu YouTube'un sağladığı açıklama verilerine dayanır.

Mevcut uygulama notları, izleme sayfasındaki video ana bilgi rozet yapısında bulunan AI açıklama etiketini tanımlar. Akış, arama ve ilişkili video listeleri aynı rozet verisini her bağlamda sunmayabilir.

Bu nedenle script, geçerli sayfada YouTube'un erişilebilir kıldığı veri ve etiketlere bağlıdır. İlgili açıklama bulunmadığında içeriği güvenilir biçimde sınıflandıramaz.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici API | Yok |
| Kalıcı durum | Userscript yöneticisi depolaması |

<a id="chapter-implementation-4"></a>

### Ayarlar ve Depolama

Seçilen filtreleme modu userscript yöneticisinin değer depolama API'si üzerinden saklanır.

Bu sayede userscript yöneticisinin depolama davranışına bağlı olarak tercih sayfa yenilemelerinden sonra da korunabilir.

Script mod seçimini Tampermonkey menü komutları üzerinden sunar. Mevcut belgelenen arayüz ayrı bir ayar panosu tanımlamaz.

<a id="chapter-implementation-5"></a>

### Teknik Davranış

Script desteklenen video kartlarının etiket alanlarını inceler ve kullanılabilir olduğunda yapay zekâ açıklama işaretçisini belirler.

Ardından seçilen modu uygular:

- Gizleme modu tanınan kartları görünür düzenden kaldırır.
- Soluklaştırma modu tanınan kartlara görsel stil uygular.
- Yalnızca göster modu tanınan etiketi bulunmayan kartları filtreler.

Kaynak kodu, tanımlı userscript API'leri üzerinden stil ve menü entegrasyonu içerir.

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yapay Zeka İçerik Filtresi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand`<br>`GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_AI_Content_Filter` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `localStorage/sessionStorage`

Kaynakta tanımlanan seçici örnekleri: Sabit seçici bulunmadı.

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `slopout_`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

#### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlatmayı ve ana özelliği kontrol edin.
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

- Script projeye ait kullanıcı hesabı sistemi tanımlamaz.
- Video bilgilerini projeye ait bir sunucuya göndermez.
- Harici sınıflandırma API'si tanımlamaz.
- Seçilen modu userscript yöneticisi depolamasında tutar.
- YouTube'un kendi açıklama verilerini kullanır.

Script, içerik üreticisinin açıklamasının doğruluğunu bağımsız olarak denetlemez.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script meta verilerinde listelenen masaüstü ve mobil YouTube web alan adlarıyla eşleşir. Çerçeveleri hariç tutar.

Algılama, YouTube'un rozet etiketlerine ve sayfa verilerine bağlıdır. YouTube açıklama bilgisinin sunuluş biçimini veya hangi sayfa oluşturucularının bu bilgiyi sağladığını değiştirebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Etikete bağımlılık:** Tanınan açıklama etiketi bulunmayan içerik bu yöntemle algılanamaz.
2. **Açıklama doğruluğu:** Script YouTube etiketini kullanır; içeriği bağımsız doğrulamaz.
3. **Oluşturucu farklılıkları:** İzleme sayfası, akış, arama sonuçları, ilişkili videolar ve Shorts farklı veri yapıları sunabilir.
4. **Site değişiklikleri:** YouTube rozet metnini, erişilebilirlik etiketlerini veya DOM yapısını değiştirebilir.
5. **Yapay zekâ analizi yoktur:** Script video/ses içeriğini inceleyerek yapay zekâ üretimi sınıflandırması yapmaz.
6. **Mod kapsamı:** Filtreleme yalnızca mevcut uygulamanın tanımlayabildiği kartlara uygulanır.
7. **Eksiksizlik garantisi yoktur:** Etiketsiz yapay zekâ içerikleri görünür kalabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Hiçbir kart filtrelenmiyor**

- Seçilen modun devre dışı olmadığını doğrulayın.
- YouTube'un geçerli sayfada yapay zekâ açıklama etiketi sunup sunmadığını kontrol edin.
- Modu değiştirdikten sonra sayfayı yenileyin.
- YouTube'un etiket veya rozet yapısını değiştirip değiştirmediğini inceleyin.

**Normal içerik gizleniyor**

Script açıklama etiketini takip eder. YouTube'un etiketlediği ancak filtrelemek istemediğiniz içerikler varsa userscript menüsünden başka bir mod seçin.

**Bazı yapay zekâ içerikleri görünmeye devam ediyor**

YouTube'un etiketlemediği veya geçerli sayfada tanınabilir biçimde sunmadığı yapay zekâ içerikleri script tarafından algılanamaz.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Yapay zekâ etiketli kartı etiketsiz kartla karşılaştır ve modu değiştir. Tanınan etiketler seçilen filtre davranışını izler. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan algılama modelini açıklar. Her YouTube sayfa oluşturucusunun veya yapay zekâ açıklama varyantının canlı ortamda test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Gizle, soluklaştır ve yalnızca göster davranışlarını ayrı tutun.
- Etiket algılamasını güncel YouTube sayfa verileriyle doğrulayın.
- Scripti yapay zekâ içerik sınıflandırıcısı olarak tanımlamayın.
- Açıklama kaynağına ilişkin sınırlamayı belgelerde koruyun.
- Meta veri veya depolama anahtarları değiştiğinde menü komutlarını ve saklanan mod davranışını yeniden kontrol edin.
- Desteklenen kart türleri veya algılama kuralları değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Tanınan yapay zekâ açıklama etiketleri için gizle, soluklaştır ve yalnızca göster modlarını içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-AI-Content-Filter.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Atıf

Kaynak kodundaki açıklamalar, projenin masteranza tarafından geliştirilen Weedout for YouTube çalışmasının userscript uyarlaması olduğunu belirtir. Özgün projenin lisans ve atıf koşulları için kaynak dosyayı inceleyin. efem360 uyarlamasının bakımı **Kemal Kalender** tarafından yürütülür.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-AI-Content-Filter.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
