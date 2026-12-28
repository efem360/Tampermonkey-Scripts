<div align="center">

# ✦ efem360 YouTube Otomatik Özetleyici

**YouTube Ask panelini açan, özet istemi gönderen ve otomasyon, sohbet görünürlüğü ile oynatma listesi davranışı için klavye kontrolleri sunan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Auto-Summarizer.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Oynatma Listesi Modları](#chapter-implementation-1)
  - [İstem ve Dil Davranışı](#chapter-implementation-2)
  - [Çalışma Şekli](#chapter-implementation-3)
  - [Odak ve Oynatıcı Kontrolleri](#chapter-implementation-4)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-5)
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

YouTube'un Ask paneli, özellik kullanılabilir olduğunda video hakkında soruları yanıtlayabilir ve özet sunabilir. Her video için paneli açıp özet istemini elle girmek tekrarlanan bir işlemdir.

efem360 YouTube Otomatik Özetleyici bu arayüz akışını otomatikleştirir. YouTube'un yerleşik Ask panelini açar, seçilen dilde özet istemini giriş alanına yazar ve gönderir.

Userscript bağımsız bir yapay zekâ modeli içermez ve özeti kendisi üretmez. İsteği YouTube'un Ask hizmeti işler ve yanıtı oluşturur.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen YouTube izleme sayfalarında yerleşik Ask panelini açar.
- Özet istemini otomatik gönderir.
- Otomatik özet özelliğini açıp kapatmayı destekler.
- Hemen manuel çalıştırmayı destekler.
- Özel istem tanımlamayı destekler.
- Her video veya liste başına bir kez oynatma listesi modları sunar.
- Ask panelini kapatma kısayolu içerir.
- Canlı sohbet görünürlüğü için kısayollar sunar.
- Tanılama komutu içerir.
- Kuyruğun ilk öğesini onay istemeden kaldırma komutu içerir.
- Oynatıcı kısayollarının kullanılabilir kalması için odağı yönetir.
- Otomasyon sırasında sayfayı kaydırmaz.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `*://www.youtube.com/*`, `*://youtube.com/*`, `*://m.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Auto-Summarizer.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Özet dili seç ve Soru paneli bulunan videoda özet komutunu çalıştır.
2. **Beklenen sonuç.** İstemin seçilen dili yansıtıp yansıtmadığını kontrol et.

<a id="chapter-usage-1"></a>

### Klavye Kısayolları

| Kısayol | İşlem |
|---|---|
| Alt+S | Otomatik özetleri aç/kapat |
| Alt+R | Hemen özet çalıştır; liste başına bir kez kısıtlamasını dikkate almaz |
| Alt+X | Ask panelini kapat |
| Alt+C | YouTube'un kendi kontrolüyle canlı sohbeti gizle/göster |
| Alt+Shift+C | Geçerli video için canlı sohbeti gizle/göster |
| Alt+P | Özel istem belirle; boş değer otomatik istem davranışına döner |
| Alt+O | Oynatma listesi modunu her video/liste başına bir kez olarak değiştir |
| Alt+H | Konsola tanılama bilgisi yazdır |
| Alt+Q | Kuyruğun ilk öğesini onay istemeden kaldır |

Klavye kısayolları tarayıcı veya diğer eklentilerin kısayollarıyla çakışabilir. Scriptin kısayolu alabilmesi için YouTube sayfasının etkin olması gerekir.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Oynatma Listesi Modları

Script iki oynatma listesi davranışını destekler:

- **Her video:** Oynatma listesi ilerledikçe desteklenen her video için özet ister.
- **Liste başına bir kez:** Geçerli oynatma listesi dizisi için otomatik özet akışını yalnızca bir kez çalıştırır.

Alt+R manuel ve anlık bir işlemdir; liste başına bir kez kısıtlamasını dikkate almaz.

<a id="chapter-implementation-2"></a>

### İstem ve Dil Davranışı

Script YouTube'un kendi Ask giriş alanını kullanır. Varsayılan özet istemini veya Alt+P ile yapılandırılan özel istemi kullanabilir.

Kaynak açıklaması seçilen dilde özet istemi davranışını belirtir. Dil seçimi ve istem metni userscript'in kendi giriş mantığına aittir; üretilen özet YouTube'un çıktısıdır.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript desteklenen YouTube sayfasında çalışır.
2. Geçerli videoyu ve otomasyon durumunu kontrol eder.
3. Özet gerektiğinde yerleşik Ask panelini açar.
4. Panelin giriş kontrolünün kullanılabilir olmasını bekler.
5. Varsayılan veya özel istemi giriş alanına yazar.
6. İstemi YouTube arayüzü üzerinden gönderir.
7. YouTube isteği işler ve yanıtını görüntüler.

Script ayrı bir özet uç noktası çağırmaz.

<a id="chapter-implementation-4"></a>

### Odak ve Oynatıcı Kontrolleri

Kaynak yorumları otomasyonun sayfayı kaydırmadığını ve Ask girişi/sohbet düğmelerinin odağı tutmaması gerektiğini açıkça belirtir.

Bu davranış, panelle etkileşimden sonra L, J, K ve Space gibi normal YouTube oynatıcı kısayollarının kullanılabilir kalmasını amaçlar.

<a id="chapter-implementation-5"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Çerçeve davranışı | `@noframes` |
| Harici API | Tanımlanmamıştır |
| Kalıcı durum | Tarayıcı `localStorage` |

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Otomatik Özetleyici` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://youtube.com/*`<br>`*://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Auto_Summarizer` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `localStorage/sessionStorage`, `document.cookie`

Örnek DOM seçicileri: `ytd-engagement-panel-section-list-renderer`, `yt-chat-input-view-model`, `button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next`, `ytd-engagement-panel-section-list-renderer[target-id]`, `#chat-container`, `#panels-full-bleed-container`, `#panels`, `ytd-live-chat-frame`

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

- İstem ve otomasyon tercihleri tarayıcı localStorage alanında saklanır.
- Projeye ait özet sunucusu tanımlamaz.
- İstemi YouTube'un kendi Ask arayüzü üzerinden gönderir.
- İstem ve video bağlamını YouTube işler.
- İsteğin yalnızca yerel olarak işlendiği iddia edilmez.

Ask üzerinden hassas video veya istem bağlamı göndermeden önce YouTube'un gizlilik ve hizmet koşullarını inceleyin.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script standart YouTube masaüstü ve mobil izleme sayfalarını hedefler. Gömülü oynatıcıları, canlı sohbet sayfalarını ve kimlik kalıcılık rotalarını hedeflemez.

YouTube'un mevcut Ask paneli etiketlerine, giriş yapısına, kontrollerine ve sayfa gezinme davranışına bağlıdır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Ask kullanılabilirliği:** Özellik geçerli hesap, bölge ve video için etkin olmalıdır.
2. **Arayüz bağımlılığı:** YouTube panel etiketlerini, giriş öğelerini veya DOM yapısını değiştirebilir.
3. **Hizmet bağımlılığı:** Özeti YouTube üretir; userscript yalnızca arayüzü otomatikleştirir.
4. **İstem bağımlılığı:** Özel istem geçerli Ask girişinin metni kabul etmesine bağlıdır.
5. **Oynatma listesi durumu:** Liste başına bir kez davranışı yerel duruma ve gezinmeye bağlıdır.
6. **Klavye çakışmaları:** Diğer tarayıcı veya eklenti kısayollarıyla çakışabilir.
7. **Bağımsız model yoktur:** Userscript yapay zekâ modeli barındırmaz veya çalıştırmaz.
8. **Çıktı garantisi yoktur:** Özetin kalitesi ve kullanılabilirliği YouTube tarafından belirlenir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Ask paneli açılmıyor**

- Geçerli hesap ve video için Ask özelliğinin kullanılabilir olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- YouTube'un Ask paneli kontrollerini değiştirip değiştirmediğini kontrol edin.

**İstem gönderilmiyor**

- Panelin yüklenmesini bekleyin.
- Beklenen giriş alanının bulunduğunu kontrol edin.
- Tarayıcı konsolundaki hataları inceleyin.

**Oynatma listesi otomasyonu yalnızca bir kez çalışıyor**

- Alt+O ile geçerli modu kontrol edin.
- Hemen manuel çalıştırma için Alt+R kullanın.
- Oynatma listesi gezinme durumunun tanındığını doğrulayın.

**Oynatıcı kısayolları çalışmıyor**

Kaynak kodu Ask girişi ve sohbet kontrollerinin odağı tutmamasını amaçlar. YouTube odak davranışını değiştirmişse odak yönetimi mantığı güncellenmelidir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Özet dili seç ve Soru paneli bulunan videoda özet komutunu çalıştır. İstemin seçilen dili yansıtıp yansıtmadığını kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan etkileşim modelini açıklar. Tüm hesaplarda, bölgelerde, video türlerinde veya Ask dağıtımlarında canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Otomatik ve manuel çalıştırma yollarını ayrı tutun.
- Klavye kısayolu tablosunu kaynak davranışıyla eş zamanlı tutun.
- YouTube güncellemelerinden sonra Ask paneli seçicilerini yeniden kontrol edin.
- Sayfayı kaydırmama davranışını koruyun.
- Ask kontrollerinin gönderimden sonra odağı tutmadığını doğrulayın.
- Oynatma listesi modu ile saklanan durumu tutarlı tutun.
- YouTube'un ürettiği özetleri userscript'e atfetmeyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Özel istem, oynatma listesi modu ve klavye kontrolleriyle ilk belgelenmiş otomatik Ask paneli özet akışı. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Auto-Summarizer.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Auto-Summarizer.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
