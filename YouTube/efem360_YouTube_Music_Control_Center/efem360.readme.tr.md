<div align="center">

# ✦ efem360 YouTube Music Kontrol Merkezi

**YouTube Music için oynatma seçeneklerini, temaları, otomatik duraklatma engelini, reklam atlamayı, beş bantlı ekolayzırı, tekli tekrarı ve yerel Opus önbelleğini tek bir yüzen panelde toplayan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Music-Control-Center.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Kontrol Paneli Alanları](#chapter-implementation-1)
  - [Ayarlar ve Kalıcılık](#chapter-implementation-2)
  - [Çalışma Zamanı ve Yinelenen Başlatma Koruması](#chapter-implementation-3)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-4)
  - [Depolama ve Performans](#chapter-implementation-5)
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

YouTube Music; oynatma, tekrar, ses ve görünüm kontrollerini arayüzün farklı alanlarına dağıtır. Çok bantlı ekolayzır veya yerel ses önbelleği gibi ek davranışlar ise tek bir kontrol alanında sunulmaz.

efem360 YouTube Music Kontrol Merkezi bu seçenekleri tek yerde toplayan yüzen bir panel ekler. Mevcut kaynak; tema seçimi, otomatik duraklatma engeli, reklam atlama, beş bantlı ekolayzır, tekli tekrar ve Opus/IndexedDB önbelleği içerir.

Bu userscript tarayıcı tarafındaki YouTube Music deneyimini değiştirir. YouTube Music hesap, abonelik veya yayın hizmetinin yerini almaz.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- YouTube Music üzerinde yüzen kontrol paneli.
- Birden fazla görsel tema seçeneği.
- Otomatik duraklatmayı önleme davranışı.
- Desteklenen oynatıcı durumları için reklam atlama mantığı.
- Beş bantlı ses ekolayzırı.
- Kesintisiz tek parça tekrarı.
- IndexedDB üzerinden Opus ses verisi önbellekleme.
- localStorage üzerinden kalıcı ayarlar.
- YouTube Music'in dinamik arayüzü için sayfa/oynatıcı gözlemi.
- SPA gezinmesinde yinelenen başlatmayı önleyen çalışma zamanı koruması.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://music.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Music-Control-Center.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.

<a id="chapter-installation-1"></a>

### Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube Music'i açın.
5. Yüzen kontrol panelini açıp mevcut özellikleri yapılandırın.

[Userscript kaynak kodunu aç / kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Bir parça başlat ve yüzen Music panelinden bir ayarı değiştir.
2. **Beklenen sonuç.** Görünen ayarı oynatımla karşılaştır ve parça değişince yeniden kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Kontrol Paneli Alanları

#### Temalar

Panel, YouTube Music arayüzü için tema seçenekleri sunar. Seçilen tema sayfa stilleri üzerinden uygulanır.

Temaların kullanılabilirliği ve kesin görünümü mevcut stil sayfasına ve YouTube Music DOM yapısına bağlıdır.

#### Otomatik Duraklatma Engeli

Script, desteklenen otomatik duraklatma davranışını önlemeyi amaçlayan mantık içerir.

Bu davranış geçerli oynatıcı yaşam döngüsüne ve YouTube Music'in iç durumuna bağlıdır. Her hesap, tarayıcı veya ağ koşulunda kesintisiz oynatma garantisi vermez.

#### Reklam Atlama

Kaynak kodu desteklenen reklam oynatma durumlarını atlamaya yönelik mantık içerir.

Bu bir ağ katmanı reklam engelleyicisi değildir. Mevcut kaynak kodunun tanıdığı oynatıcı davranışına göre çalışır ve YouTube Music reklam/oynatıcı uygulamasını değiştirirse çalışmayabilir.

#### Beş Bantlı Ekolayzır

Panel ses ayarı için beş bantlı ekolayzır sunar.

Ekolayzır sayfanın erişebildiği oynatma ses yolu üzerinde çalışır. Ses işleme desteği ve sonuçları tarayıcıya ve YouTube Music oynatıcı değişikliklerine göre farklılaşabilir.

#### Tekli Tekrar

Tekli tekrar özelliği, geçerli parça sona erdiğinde sonraki parçaya geçmek yerine aynı parçanın yeniden çalmasını amaçlar.

Mevcut parça/oynatıcı durumuna ve sitenin oynatma olaylarına bağlıdır.

#### Opus / IndexedDB Önbelleği

Kaynak kodu IndexedDB kullanarak Opus ses parçalarını yerel olarak önbelleğe alır.

Önbellek tarayıcının yerel site depolama alanında tutulur. Disk alanı tüketebilir ve tarayıcı site verisi temizliğiyle silinebilir. Bulut yedeği değildir ve cihazlar arasında eşitlenmez.

<a id="chapter-implementation-2"></a>

### Ayarlar ve Kalıcılık

Script yapılandırmayı `ytm-pro4-` önekiyle başlayan anahtarlar kullanarak tarayıcı localStorage alanında saklar.

Ayar türüne göre boolean, sayısal değerler ve serileştirilmiş nesneler saklanabilir.

Opus önbelleği yapılandırma depolamasından ayrıdır ve IndexedDB kullanır.

YouTube Music için localStorage veya IndexedDB verilerinin temizlenmesi tercihleri sıfırlayabilir veya önbelleğe alınmış ses verilerini kaldırabilir.

<a id="chapter-implementation-3"></a>

### Çalışma Zamanı ve Yinelenen Başlatma Koruması

Userscript `document-start` zamanında çalışır ve sayfa bağlamına enjekte edilir.

YouTube Music tek sayfa uygulamasıdır; gezinme sırasında userscript kodunu yeniden değerlendirebilir veya arayüzü yeniden oluşturabilir. Kaynak kodu aynı sayfa bağlamında panelin ve dinleyicilerin yinelenen başlatılmasını önlemek için `window` üzerinde çalışma zamanı anahtarı tanımlar.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://music.youtube.com/*` |
| Userscript sürümü | `1.0.0` |
| Dahili çalışma etiketi | `YTM Pro v7.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Enjeksiyon bağlamı | Sayfa |
| Yapılandırma depolaması | `localStorage` |
| Ses önbelleği | IndexedDB |
| Lisans | GPL-3.0 |

Mevcut meta verilerde GM API izni tanımlanmamıştır. Tarayıcı sayfa API'leri ve yerel depolama mekanizmaları kullanılır.

<a id="chapter-implementation-5"></a>

### Depolama ve Performans

Opus önbelleği, saklanan ses verisi miktarına göre önemli miktarda yerel disk alanı tüketebilir.

IndexedDB depolama sınırları tarayıcıya ve kullanılabilir disk alanına göre değişir. Depolama baskısı altında tarayıcı site verilerini temizleyebilir veya kullanıcı site verilerini sildiğinde önbellek kaldırılır.

Ekolayzır üzerinden ses işleme de ek CPU kaynağı kullanabilir.

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Music Kontrol Merkezi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://music.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | `page` |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Music_Control_Center` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `XMLHttpRequest`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `localStorage/sessionStorage`, `indexedDB`

Örnek DOM seçicileri: `ytmusic-player-bar`, `ytmusic-player-bar ytmusic-repeat-button-renderer`, `ytmusic-repeat-button-renderer`, `video`, `#player`, `#movie_player`, `ytmusic-you-there-renderer`, `yt-button-shape button, tp-yt-paper-button, button`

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

- Tercihler YouTube Music'in yerel tarayıcı depolamasında tutulur.
- Opus ses parçaları yerel IndexedDB alanında önbelleğe alınır.
- Kaynak kodu efem360 bulut hesabı veya uzak önbellek tanımlamaz.
- Önbellek tarayıcı profiline özeldir ve otomatik olarak eşitlenmez.
- Script YouTube Music sayfası ve oynatma hattı üzerinde çalışır.

Userscript YouTube Music'in kendi yayın ve reklam davranışlarıyla etkileşime girer. YouTube'un kendi ağ istekleri ve veri işleme faaliyetleri YouTube/Google politikalarına tabidir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script yalnızca `music.youtube.com` alan adını hedefler.

YouTube Music'in mevcut oynatıcı iç yapılarına, ses hattına, reklam durumlarına, DOM yapısına, localStorage ve IndexedDB davranışına bağlıdır.

Oynatıcı iç yapısındaki değişiklikler ekolayzır, Opus önbelleği, reklam atlama ve otomatik duraklatma engeli özelliklerini birbirinden bağımsız etkileyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Platforma özeldir:** Script standart YouTube izleme sayfası için değil, YouTube Music içindir.
2. **İç API bağımlılığı:** Oynatıcı ve ses davranışı önceden haber verilmeksizin değişebilir.
3. **Reklam davranışı:** Reklam atlama mantığı evrensel ağ katmanı reklam engelleyicisi değildir.
4. **Oynatma sürekliliği:** Otomatik duraklatma engeli kesintisiz oynatma garantisi vermez.
5. **Ses önbelleği boyutu:** IndexedDB önbelleği yerel depolama alanı tüketir.
6. **Tarayıcı farklılığı:** Ses işleme ve depolama davranışı tarayıcılar arasında değişir.
7. **Yerel kalıcılık:** Ayarlar ve önbellek cihazlar arasında otomatik eşitlenmez.
8. **Hizmet garantisi yoktur:** YouTube Music scriptin dayandığı uygulama yollarını değiştirebilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Panel görünmüyor**

- Userscript'in `music.youtube.com` üzerinde etkin olduğunu doğrulayın.
- Sayfayı yenileyin.
- Tarayıcı konsolunda başlatma hatalarını kontrol edin.
- Scriptin başka bir sürümünün zaten panel eklemediğini doğrulayın.

**Ekolayzırın duyulabilir etkisi yok**

- Geçerli oynatıcının ses yolunun script tarafından kullanılabildiğini doğrulayın.
- Tarayıcı ses izinlerini ve çıkış ayarlarını kontrol edin.
- Başka bir parça deneyin.
- YouTube Music'in ses hattını değiştirip değiştirmediğini değerlendirin.

**Önbellek kullanılmıyor**

- Site için IndexedDB'nin kullanılabilir olduğunu kontrol edin.
- Tarayıcı depolama kısıtlamalarını inceleyin.
- YouTube Music site verilerini temizlemenin yerel önbelleği sildiğini unutmayın.

**YouTube Music güncellemesinden sonra özellik çalışmıyor**

Oynatıcı iç yapıları ve DOM farklı zamanlarda değişebilir. İlgisiz panel bileşenlerini değiştirmeden önce etkilenen özelliği belirleyin.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Bir parça başlat ve yüzen Music panelinden bir ayarı değiştir. Görünen ayarı oynatımla karşılaştır ve parça değişince yeniden kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen özellikleri açıklar. Her tema, ekolayzır bandı, reklam durumu, tarayıcı veya ses önbelleği senaryosunun canlı test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Panel ayarlarıyla localStorage anahtarlarını eş zamanlı tutun.
- Opus önbelleğini tercih depolamasından ayrı tutun.
- IndexedDB temizleme ve depolama büyümesi davranışını gözden geçirin.
- YouTube Music güncellemelerinden sonra ses işleme ve oynatıcı kancalarını yeniden kontrol edin.
- Reklam atlamayı evrensel reklam engelleme olarak tanımlamayın.
- Yinelenen başlatmayı önleyen çalışma zamanı korumasını koruyun.
- Panel bölümleri, depolama anahtarları veya oynatma özellikleri değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Mevcut userscript meta veri sürümü. Kaynak çalışma zamanı dahili derleme etiketini YTM Pro v7.0 olarak tanımlar. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Music-Control-Center.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından deponun GPL-3.0 lisansı kapsamında geliştirilmiştir. Dağıtım koşulları için kök lisans dosyasını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Music-Control-Center.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
