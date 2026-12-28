<div align="center">

# ✦ efem360 YouTube Otomatik Özet İstemi

**YouTube'un yerleşik Ask panelini açan ve özet istemi gönderen; otomasyon, sohbet görünürlüğü ve oynatma listesi davranışı için klavye kontrolleri sunan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 0.19](https://img.shields.io/badge/Version-0.19-2563EB?style=for-the-badge)](./YouTube-Auto-Summary-Prompt.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Oynatma Listesi Davranışı](#chapter-implementation-1)
  - [Otomasyon Nasıl Çalışır?](#chapter-implementation-2)
  - [Gereksinimler](#chapter-implementation-3)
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

YouTube'un Ask paneli, video hakkında soru sormak ve özet istemek için kullanılabilir. Her video için paneli açma ve aynı istemi gönderme adımlarını tekrarlamak zaman alabilir.

efem360 YouTube Otomatik Özet İstemi, bu etkileşimi YouTube'un mevcut Ask arayüzü üzerinden otomatikleştirir. Yerleşik paneli bulur, özet istemini giriş alanına yazar ve gönderir. Bağımsız bir yapay zekâ modeli içermez ve özeti kendisi üretmez.

Özet yanıtı YouTube'un kendi Ask özelliği tarafından oluşturulur. Kullanılabilirlik; hesap, bölge, dağıtım, video ve hizmet koşullarına bağlıdır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Otomasyon çalıştığında YouTube'un yerleşik Ask panelini açar.
- Panelin kendi giriş alanı üzerinden özet istemi gönderir.
- Otomatik özet özelliğini açıp kapatmayı destekler.
- Manuel özet çalıştırma komutu sunar.
- Özel istem tanımlamayı destekler.
- Oynatma listesi işleme modları sunar.
- Ask panelini kapatma kontrolü sağlar.
- Canlı sohbet görünürlüğü için kısayollar sunar.
- Tarayıcı konsoluna tanılama bilgisi yazdıran kısayol içerir.
- Kuyruğun ilk öğesini kaldırma komutu içerir.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `0.19` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./YouTube-Auto-Summary-Prompt.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. YouTube Soru paneli bulunan bir videoda özet kısayolunu kullan.
2. **Beklenen sonuç.** Servis erişilebilir durumdaysa Soru paneli yapılandırılan istemle açılır.

<a id="chapter-usage-1"></a>

### Klavye Kısayolları

| Kısayol | İşlem |
|---|---|
| Alt+S | Otomatik özetleri aç/kapat |
| Alt+R | Hemen özet çalıştır |
| Alt+X | Ask panelini kapat |
| Alt+C | YouTube'un kendi kontrolüyle canlı sohbeti aç/kapat |
| Alt+Shift+C | Yalnızca geçerli video için sohbet görünürlüğünü değiştir |
| Alt+P | Özel istem belirle; boş değer otomatik davranışa döner |
| Alt+O | Oynatma listesi modunu değiştir: her video veya liste başına bir kez |
| Alt+H | Tarayıcı konsoluna tanılama bilgisi yazdır |
| Alt+Q | Onay istemeden kuyruğun ilk öğesini kaldır |

Klavye kısayolları tarayıcı, işletim sistemi veya başka eklentilerin kısayollarıyla çakışabilir. Yalnızca YouTube sayfası etkin durumdayken kullanın.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Oynatma Listesi Davranışı

Script, otomatik özetin her video için mi yoksa liste başına yalnızca bir kez mi çalışacağını belirleyen bir oynatma listesi modu içerir.

Manuel çalıştırma kısayolu hemen işlem başlatır ve oynatma listesi için tanımlanan "bir kez" kısıtlamasını dikkate almaz.

Mevcut uygulama notlarına göre scriptin durum ve istem tercihleri tarayıcı localStorage alanında tutulur.

<a id="chapter-implementation-2"></a>

### Otomasyon Nasıl Çalışır?

1. Userscript desteklenen YouTube sayfasında çalışır.
2. Geçerli videoyu ve otomasyon durumunu kontrol eder.
3. Gerektiğinde YouTube'un yerleşik Ask panelini açar.
4. Panelin istem giriş alanını bulur.
5. Seçili veya varsayılan özet istemini alana yazar.
6. İstemi YouTube arayüzü üzerinden gönderir.
7. İsteği YouTube işler ve kendi yanıtını görüntüler.

Script YouTube'un sayfa kontrollerine bağlıdır ve ayrı bir özet API'si çağırmaz.

<a id="chapter-implementation-3"></a>

### Gereksinimler

- Uyumlu bir userscript yöneticisine sahip tarayıcı.
- Desteklenen bir YouTube izleme sayfası.
- Ask özelliğinin geçerli hesap ve video için kullanılabilir olması.
- Çalışan internet bağlantısı.
- Scriptin beklediği Ask paneli kontrollerinin ve giriş alanlarının mevcut olması.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| Sürüm | `0.19` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici API | Yok |
| Kalıcı durum | Tarayıcı `localStorage` |

Mevcut meta verilerde Tampermonkey GM API izni tanımlanmamıştır.

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Otomatik Özetleyici` |
| Sürüm | `0.19` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://youtube.com/*`<br>`*://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Auto_Summary_Prompt` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js` |

#### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `requestAnimationFrame`
- `setInterval`
- `setTimeout`
- `localStorage / sessionStorage`
- `document.cookie`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

#### DOM Entegrasyon Noktaları

- `ytd-engagement-panel-section-list-renderer`
- `yt-chat-input-view-model`
- `button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next`
- `ytd-engagement-panel-section-list-renderer[target-id]`
- `#chat-container`
- `#panels-full-bleed-container`
- `#panels`
- `ytd-live-chat-frame`

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

#### Depolama ve Veri Akışı

Kaynak taramasında sabit anahtarla çağrılan bir userscript/localStorage depolama işlemi bulunmadı.

Meta veride ayrıca `@connect` izni tanımlanmamıştır. Bu durum, sayfanın kendi kaynaklarına yaptığı normal istekler hakkında tek başına hüküm vermez.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

#### Manuel Doğrulama ve Bakım

1. Userscript'i eşleşen bir sayfada etkinleştirin ve başlangıç davranışını kontrol edin.
2. Scriptin temel özelliğini gerçek hedef öğe üzerinde doğrulayın.
3. Kaynakta `MutationObserver` varsa dinamik içerik veya SPA gezinmesi sonrasında yeniden çalıştığını kontrol edin.
4. Kaynakta depolama API'si varsa ayarların yeniden yükleme sonrasında korunup korunmadığını kontrol edin.
5. `@connect` veya `@require` tanımlıysa ilgili harici kaynağın erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmaması gerektiğini doğrulayın.
7. Site arayüzü değiştiğinde yukarıdaki seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodundan çıkarılan teknik başvuru bilgisidir; canlı tarayıcı testi yapıldığı anlamına gelmez.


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

- Script istem ve otomasyon durumunu tarayıcı localStorage alanında saklar.
- Ayrı proje hesabı sistemi tanımlamaz.
- Projeye ait özet sunucusu tanımlamaz.
- İstemi YouTube'un kendi Ask arayüzü üzerinden gönderir.
- Video ve istem işleme işlemleri YouTube tarafından yürütülür.

Ask üzerinden gönderilen istem ve video bağlamı YouTube'un hizmet davranışına ve politikalarına tabidir. İçeriğin yalnızca yerel olarak işlendiğini varsaymayın.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk ve Sınırlamalar

1. **Ask kullanılabilirliği:** Özellik geçerli hesap, bölge ve video için etkin olmalıdır.
2. **Arayüz bağımlılığı:** YouTube panel etiketlerini, düğmeleri, giriş alanlarını veya DOM yapısını değiştirebilir.
3. **Hizmet bağımlılığı:** Script arayüzü otomatikleştirir; özeti YouTube üretir.
4. **İstem davranışı:** Özel istem içeriği, panelin metin girişini kabul etmesine bağlıdır.
5. **Oynatma listesi davranışı:** Liste başına bir kez modu, scriptin yerel durumuna ve oynatma listesi gezinme mantığına bağlıdır.
6. **Klavye çakışmaları:** Tarayıcı veya diğer eklentilerin kısayollarıyla çakışabilir.
7. **Bağımsız model yoktur:** Userscript yapay zekâ modeli içermez veya barındırmaz.
8. **Özet kalitesi garantisi yoktur:** Sonuç YouTube'un Ask hizmeti tarafından oluşturulur.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Ask paneli açılmıyor**

- Geçerli video/hesap için Ask özelliğinin kullanılabilir olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- YouTube'un Ask paneli kontrollerini değiştirip değiştirmediğini kontrol edin.

**İstem gönderilmiyor**

- Panelin tamamen yüklendiğini doğrulayın.
- İstem giriş alanının kullanılabilir olduğunu kontrol edin.
- Tarayıcı konsolundaki hataları inceleyin.

**Oynatma listesindeki her video için otomatik özet çalışmıyor**

- Alt+O ile mevcut oynatma listesi modunu kontrol edin.
- Hemen çalıştırmak için Alt+R kullanın.
- Geçerli videoda Ask panelinin kullanılabilir olduğunu doğrulayın.

**Klavye kısayolu çalışmıyor**

- YouTube sayfasına odaklanın.
- Tarayıcı veya eklenti kısayolu çakışmalarını kontrol edin.
- Başka bir odaklı giriş alanının tuş olayını tüketmediğini doğrulayın.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | YouTube Soru paneli bulunan bir videoda özet kısayolunu kullan. Servis erişilebilir durumdaysa Soru paneli yapılandırılan istemle açılır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen etkileşim modelini açıklar. Tüm YouTube hesaplarında, bölgelerde, video türlerinde veya Ask özelliği dağıtımlarında canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Otomatik ve manuel çalıştırma ayrımını koruyun.
- Klavye kısayolu haritası değişirse belgeyi güncelleyin.
- YouTube güncellemelerinden sonra Ask paneli seçicilerini ve etiketlerini yeniden kontrol edin.
- Oynatma listesi modunun kayıtlı durumla tutarlı çalışmasını sağlayın.
- YouTube tarafından üretilen yanıtı userscript'in ürettiği bir sonuç olarak tanımlamayın.
- İstem işleme veya depolama davranışı değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 0.19 | Yerleşik Ask paneli otomasyonu, özet istemi gönderimi, özel istem, oynatma listesi modu ve klavye kontrollerini içeren mevcut belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./YouTube-Auto-Summary-Prompt.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./YouTube-Auto-Summary-Prompt.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
