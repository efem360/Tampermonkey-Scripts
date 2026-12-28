<div align="center">

# ✦ efem360 YouTube Music Kontrol Paneli

**Tema, otomatik duraklatma engeli, reklam atlama, beş bantlı ekolayzır, tekli tekrar ve yerel ses önbelleği için yüzen panel sunan bağımsız YouTube Music userscript'i.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 7.0.0](https://img.shields.io/badge/Version-7.0.0-2563EB?style=for-the-badge)](./YouTube-Music-Control-Panel.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Music_Control_Panel/YouTube-Music-Control-Panel.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Panel Bölümleri](#chapter-implementation-1)
  - [Çalışma Zamanı ve Sayfa Yaşam Döngüsü](#chapter-implementation-2)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-3)
  - [Depolama ve Performans](#chapter-implementation-4)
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

YouTube Music oynatma, ses, tekrar ve görünüm kontrollerini arayüzün farklı alanlarına dağıtır. Çok bantlı ekolayzır ve yerel ses önbelleği gibi ek seçenekler ayrı araç veya özel davranış gerektirir.

efem360 YouTube Music Kontrol Paneli bu özellikleri yüzen bir kontrol panelinde toplar. 7.0.0 sürümü tema seçenekleri, otomatik duraklatma engeli, reklam atlama, beş bantlı ekolayzır, tekli tekrar ve IndexedDB üzerinden yerel ses önbelleği içerir.

Bu, YouTube Music için bağımsız bir userscript'tir. Resmi oynatıcının yerini almaz ve hesap düzeyinde Premium özellikleri sağlamaz.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- YouTube Music yüzen kontrol paneli.
- Birden fazla arayüz teması.
- Otomatik duraklatma engeli.
- Desteklenen oynatıcı durumları için reklam atlama mantığı.
- Beş bantlı ses ekolayzırı.
- Kesintisiz tek parça tekrarı.
- IndexedDB kullanarak yerel ses önbelleği.
- localStorage içinde kalıcı yapılandırma.
- Dinamik oynatıcı/arayüz gözlemi.
- Yinelenen panel ve olay dinleyicisi başlatmasını önleyen çalışma zamanı koruması.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Music_Control_Panel/YouTube-Music-Control-Panel.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `7.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./YouTube-Music-Control-Panel.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.

<a id="chapter-installation-1"></a>

### Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. `music.youtube.com` adresini açın.
5. Tema, oynatma, ekolayzır ve önbellek seçeneklerini yapılandırmak için yüzen paneli kullanın.

[Userscript kaynak kodunu aç / kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Music_Control_Panel/YouTube-Music-Control-Panel.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Bir parça başlat ve yüzen Music panelinden bir ayarı değiştir.
2. **Beklenen sonuç.** Görünen ayarı oynatımla karşılaştır ve parça değişince yeniden kontrol et.

<a id="chapter-usage-1"></a>

### Yapılandırma Depolaması

Kaynak kodu tercihleri localStorage içinde şu önekle başlayan anahtarlar üzerinden saklar:

`ytm-pro4-`

Yapılandırma yardımcısı beklenen veri türüne göre değerleri okur ve yazar. Boolean, sayısal ve serileştirilmiş nesne değerleri saklanabilir.

Ses önbelleği yapılandırma tercihlerinden ayrıdır ve IndexedDB kullanır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Panel Bölümleri

#### Tema Kontrolleri

Tema seçenekleri sayfa stilleri üzerinden YouTube Music arayüzünün görünümünü değiştirir. Kesin görünüm seçilen temaya ve geçerli YouTube Music DOM yapısına bağlıdır.

#### Oynatma Davranışı

Panel otomatik duraklatma engeli ve tekli tekrar dâhil desteklenen oynatma davranışları için kontroller içerir.

Otomatik duraklatma engeli seçili otomatik duraklatma davranışlarını önlemeye çalışır. Tekli tekrar, parça bittiğinde aynı parçayı yeniden oynatmayı amaçlar.

#### Reklam Atlama

Kaynak kodu desteklenen reklam oynatma durumlarını atlamaya yönelik mantık içerir. Bu, evrensel ağ katmanı reklam engelleyicisi değil, oynatıcı durumu işlemidir.

#### Beş Bantlı Ekolayzır

Ekolayzır ses çıkışını ayarlamak için beş frekans bandı sunar. Tarayıcının kullanılabilir ses işleme yoluna ve YouTube Music oynatıcı uygulamasına bağlıdır.

#### Yerel Ses Önbelleği

Script Opus ses parçalarını IndexedDB içinde önbelleğe alır. Önbellek tarayıcı tarafından yerel olarak saklanır ve disk alanı tüketebilir.

Bulut hizmeti değildir, cihazlar arasında otomatik eşitlenmez ve YouTube Music site verileri temizlendiğinde silinebilir.

<a id="chapter-implementation-2"></a>

### Çalışma Zamanı ve Sayfa Yaşam Döngüsü

Userscript `document-start` zamanında çalışır ve sayfa bağlamına enjekte edilir.

YouTube Music tek sayfa uygulamasıdır. Kaynak kodu gezinme sırasında yeniden değerlendirme olduğunda aynı sayfa bağlamında yinelenen panel veya olay dinleyicisi başlatılmasını önlemek için `window` üzerinde çalışma zamanı anahtarı tanımlar.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://music.youtube.com/*` |
| Sürüm | `7.0.0` |
| Dahili çalışma etiketi | `YTM Pro v7.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Enjeksiyon bağlamı | Sayfa |
| Yapılandırma depolaması | localStorage |
| Ses önbelleği | IndexedDB |
| Lisans | MIT |

<a id="chapter-implementation-4"></a>

### Depolama ve Performans

IndexedDB ses verilerini yerel olarak saklar ve önbelleğe alınan içerik miktarına göre önemli disk alanı kullanabilir.

Depolama kotaları tarayıcıya ve cihaza göre değişir. Tarayıcı depolama baskısı altında site verilerini kaldırabilir veya kullanıcı YouTube Music verilerini temizlediğinde önbellek silinir.

Ekolayzır ve ses işleme hattı tarayıcı uygulamasına ve geçerli oynatıcıya bağlı olarak ek CPU yükü oluşturabilir.

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Music Kontrol Merkezi` |
| Sürüm | `7.0.0` |
| Eşleşen adresler | `https://music.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | `page` |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Music_Control_Panel` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Music_Control_Panel/YouTube-Music-Control-Panel.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Music_Control_Panel/YouTube-Music-Control-Panel.js` |

#### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `XMLHttpRequest`
- `requestAnimationFrame`
- `setInterval`
- `setTimeout`
- `localStorage / sessionStorage`
- `IndexedDB`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

#### DOM Entegrasyon Noktaları

- `ytmusic-player-bar`
- `ytmusic-player-bar ytmusic-repeat-button-renderer`
- `ytmusic-repeat-button-renderer`
- `video`
- `#player`
- `#movie_player`
- `ytmusic-you-there-renderer`
- `yt-button-shape button, tp-yt-paper-button, button`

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

- Yapılandırma tercihleri YouTube Music için tarayıcının localStorage alanında saklanır.
- Opus ses parçaları yerel IndexedDB içinde önbelleğe alınır.
- Kaynak kodu efem360 bulut hesabı veya uzak önbellek tanımlamaz.
- Önbellek cihazlar arasında otomatik eşitlenmez.
- Script YouTube Music'in kendi oynatıcı ve oynatma hattıyla etkileşime girer.

YouTube Music'in kendi yayın istekleri, hesap verileri ve hizmet işlemleri YouTube/Google tarafından yönetilir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script yalnızca `music.youtube.com` alan adını hedefler.

YouTube Music'in oynatıcı iç yapılarına, ses hattına, reklam durumlarına, DOM yapısına, localStorage ve IndexedDB'ye bağlıdır. Bu sistemlerden birindeki değişiklik panelin tamamını değil, belirli özellikleri etkileyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Yalnızca YouTube Music:** Script standart YouTube izleme sayfası için tasarlanmamıştır.
2. **Oynatıcı iç yapıları:** Ses ve oynatma kancaları YouTube Music uygulama ayrıntılarına bağlıdır.
3. **Reklam atlama:** Özellik evrensel ağ katmanı reklam engelleyicisi değildir.
4. **Duraklatma önleme:** Otomatik duraklatma engeli her durumda kesintisiz oynatma garantisi vermez.
5. **Yerel önbellek:** IndexedDB tarayıcı depolaması kullanır ve temizlenebilir.
6. **Tarayıcı farklılıkları:** Ses işleme ve depolama sınırları değişebilir.
7. **Bulut eşitlemesi yoktur:** Tercihler ve önbellek tarayıcı profiline yereldir.
8. **Hizmet değişiklikleri:** YouTube Music scriptin dayandığı oynatıcı davranışını değiştirebilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Yüzen panel görünmüyor**

- Userscript'in `music.youtube.com` üzerinde etkin olduğunu doğrulayın.
- Sayfayı yenileyin.
- Tarayıcı konsolunda başlatma hatalarını kontrol edin.
- Aynı userscript'in başka bir kopyasının zaten etkin olmadığından emin olun.

**Ekolayzır ayarlarının duyulabilir etkisi yok**

- Geçerli ses yolunun scriptin işleyebildiği durumda olduğunu doğrulayın.
- Tarayıcı ses çıkışı ve izinlerini kontrol edin.
- Başka bir parça deneyin.
- YouTube Music'in ses hattını değiştirip değiştirmediğini inceleyin.

**Ses önbelleği kullanılamıyor**

- Site için IndexedDB'nin kullanılabilir olduğunu kontrol edin.
- Tarayıcı depolama kısıtlamalarını inceleyin.
- YouTube Music site verilerini temizlemenin yerel önbelleği sildiğini unutmayın.

**Güncellemeden sonra bir özellik çalışmıyor**

Önce etkilenen özelliği belirleyin. YouTube Music oynatıcı iç yapılarını, reklam durumlarını veya ses işleme hattını birbirinden bağımsız değiştirebilir.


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

Bu belge mevcut kaynak meta verilerini ve belgelenen özellikleri açıklar. Her tarayıcıda, temada, ekolayzır ayarında, reklam durumunda veya önbellek senaryosunda canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- localStorage anahtarlarını ve panel kontrollerini eş zamanlı tutun.
- IndexedDB ses önbelleğini tercih depolamasından ayrı tutun.
- Önbellek büyümesi ve temizleme davranışını gözden geçirin.
- YouTube Music güncellemelerinden sonra ses ve oynatıcı kancalarını yeniden kontrol edin.
- Reklam atlamayı evrensel reklam engelleme olarak tanımlamayın.
- Yinelenen başlatma korumasını koruyun.
- Panel bölümleri, depolama veya oynatma davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 7.0.0 | Yüzen kontroller, temalar, otomatik duraklatma engeli, reklam atlama, beş bantlı EQ, tekli tekrar ve IndexedDB ses önbelleği içeren YouTube Music Pro 7.0 sürümü. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./YouTube-Music-Control-Panel.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından userscript meta verilerinde belirtilen MIT lisansı kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./YouTube-Music-Control-Panel.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
