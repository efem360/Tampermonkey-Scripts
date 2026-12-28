<div align="center">

# ✦ efem360 YouTube Beğenmeme Sayacı

**Return YouTube Dislike verilerini desteklenen YouTube sayfalarına entegre eden; beğenmeme/beğenme oy sunumu ekleyen ve renkler ile oy gönderimini yapılandırma seçenekleri sunan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Dislike-Counter.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Veri Kaynağı ve İstekler](#chapter-implementation-1)
  - [Oy Durumu ve Görünüm](#chapter-implementation-2)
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

YouTube standart arayüzünde herkese açık beğenmeme sayısı göstermez. Return YouTube Dislike bağımsız tahmin ve oy hizmeti sunar.

efem360 YouTube Beğenmeme Sayacı bu veriyi desteklenen YouTube sayfalarına entegre eder. Tahmini beğenmeme sayılarını görüntüleyebilir, oy durumu göstergeleri oluşturabilir, renkli geri bildirim uygulayabilir ve görünüm ile oy gönderme davranışı için ayarlar sunar.

Görüntülenen beğenmeme sayısı harici servisin tahminidir; resmî YouTube metriği değildir.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Return YouTube Dislike servisinden oy verisi alır.
- Tahmini beğenmeme bilgisini YouTube oynatıcı kontrollerinde gösterir.
- Beğen/beğenmeme oy durumu göstergeleri ekler.
- Oy kontrolleri ve değerlendirme çubuğu için renkli geri bildirim kullanır.
- Yapılandırılabilir görünüm ayarları sunar.
- Oy gönderimini kontrol eden ayar içerir.
- Tercihler için userscript yöneticisi depolamasını kullanır.
- YouTube dinamik sayfa ve oynatıcı değişikliklerini gözlemler.
- Aynı sayfa bağlamında yinelenen başlatmayı önler.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `*://*.youtube.com/*` |
| Hariç tutulan sayfalar | `*://music.youtube.com/*`, `*://*.music.youtube.com/*` |
| Başlatma aşaması | `document-end` |
| İstenen izinler | `GM.getValue`, `GM.setValue`, `GM.deleteValue`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_addStyle` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Dislike-Counter.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Beğenmeme servisi erişilebilirken bir video ve bir Short aç.
2. **Beklenen sonuç.** Tahmini değeri iki görünümde de kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Veri Kaynağı ve İstekler

Script şu servisle iletişim kurar:

`returnyoutubedislikeapi.com`

Servis YouTube ve efem360'dan bağımsızdır. Geçerli video kimliği oy bilgisini almak için kullanılır.

Oy gönderimi etkinse ve kullanıcı desteklenen oy kontrolleriyle etkileşime girerse script oyu harici servise gönderebilir. Etkinleştirmeden önce oy gönderme ayarını inceleyin.

<a id="chapter-implementation-2"></a>

### Oy Durumu ve Görünüm

Kaynak kodu beğen/beğenmeme kontrolleri için durum işleme mantığı içerir ve kullanılabilir oy verisine göre görsel stil uygular.

Renk ve görüntüleme ayarları yapılandırma seçenekleridir. Kesin değerleri ve varsayılanları kaynak kodu ve userscript menüsünde tanımlıdır.

Script YouTube'un kendi hesap API'si üzerinden kullanıcının YouTube Beğen durumunu değiştirmez. Oy verisi ve oy gönderimi Return YouTube Dislike üzerinden işlenir.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Geçerli videoyu ve ilgili oynatıcı kontrollerini belirler.
3. Return YouTube Dislike servisinden oy verisi ister.
4. Dönen sayıları ve oy durumu bilgisini okur.
5. Beğenmeme göstergesini ve renk geri bildirimini oluşturur.
6. Yeni videoda görüntüyü güncellemek için sayfa/oynatıcı değişikliklerini izler.
7. Etkinse oy etkileşimlerini harici servise gönderir.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_xmlhttpRequest`, `GM_registerMenuCommand` |
| Bağlanılan alan | `returnyoutubedislikeapi.com` |
| Çerçeve davranışı | `@noframes` |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Beğenmeme Sayacı` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://*.youtube.com/*` |
| Hariç tutulan adresler | `*://music.youtube.com/*`<br>`*://*.music.youtube.com/*` |
| Çalıştırma aşaması | `document-end` |
| İzinler | `GM.getValue`<br>`GM.setValue`<br>`GM.deleteValue`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_deleteValue`<br>`GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Dislike-Counter/efem360-YouTube-Dislike-Counter.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Kaynakta tanımlanan örnek DOM seçicileri: `svg`, `like-button-view-model`, `button`, `[data-ryd-video-id]`, `button, tp-yt-paper-button#button`, `ytd-watch-flexy, ytd-watch-grid`, `ytd-reel-video-renderer`, `reel-action-bar-view-model`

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

### Gizlilik ve Harici İletişim

- Oy verisi istemek için geçerli video kimliği Return YouTube Dislike servisine gönderilir.
- Oy gönderimi etkinse oy etkileşimleri bu servise gönderilebilir.
- Tercihler userscript yöneticisi üzerinden saklanır.
- Script efem360'a ait oy veritabanı tanımlamaz.
- Return YouTube Dislike bağımsız bir harici servistir.

Harici servisin gizlilik koşullarını ve scriptin oy gönderme yapılandırmasını inceleyin. Oy etkileşimlerinin yerel kaldığını varsaymayın.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script standart YouTube web sayfalarını hedefler ve çerçeveleri hariç tutar.

YouTube'un mevcut oynatıcı kontrollerine ve Return YouTube Dislike API yanıt biçimine bağlıdır. Oynatıcı tasarımı veya API değişiklikleri gösterimi ve oy işlemeyi etkileyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Tahmini metrik:** Beğenmeme sayıları YouTube tarafından değil bağımsız servis tarafından sağlanır.
2. **Harici bağımlılık:** Veri kullanılabilirliği Return YouTube Dislike servisine bağlıdır.
3. **Oy gönderimi:** Etkin olduğunda oy etkileşimleri harici servise gönderilir.
4. **Oynatıcı DOM bağımlılığı:** YouTube oy kontrollerinin konumunu ve yapısını değiştirebilir.
5. **Kapsam:** Bazı videolar için oy verisi bulunmayabilir.
6. **Resmî hesap metriği değildir:** Görüntülenen sayı YouTube Studio veya hesap raporu değildir.
7. **Yönetici depolaması:** Tercihler userscript yöneticisinin depolama uygulamasına bağlıdır.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Beğenmeme verisi görünmüyor**

- Geçerli video için Return YouTube Dislike verisi bulunup bulunmadığını kontrol edin.
- Bağlanılan alan adına ait ağ hatalarını inceleyin.
- Oynatıcı kontrollerinin yüklendiğini doğrulayın.

**Oy durumu veya renkler yanlış görünüyor**

Görünüm ayarlarını ve servisten dönen veriyi inceleyin. YouTube oynatıcı kontrol yapısını değiştirmiş olabilir.

**Oy gönderimi istenmiyor**

Userscript ayarlarından oy gönderme seçeneğini kapatın. Tahmin görüntüleme ile oy gönderme ayrı davranışlardır.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Beğenmeme servisi erişilebilirken bir video ve bir Short aç. Tahmini değeri iki görünümde de kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve entegrasyon modelini açıklar. Her videoda veri bulunduğu veya harici tahminin YouTube iç sayılarıyla aynı olduğu iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Tahmini görüntüleme ile oy gönderimini ayrı tutun.
- Harici oy gönderme davranışını ayarlarda açıkça belirtin.
- API istek ve yanıt işlemesini servisle uyumlu tutun.
- YouTube güncellemelerinden sonra oynatıcı seçicilerini yeniden kontrol edin.
- Tahmini sayıları resmî metrik olarak tanımlamayın.
- Ayarlar, oy işleme veya API davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Oy durumu gösterimi ve yapılandırılabilir oy davranışıyla ilk belgelenmiş Return YouTube Dislike entegrasyonu. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Dislike-Counter.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Return YouTube Dislike bağımsız bir üçüncü taraf servisidir. Dağıtım koşulları için depo lisansını ve kaynak bildirimlerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Dislike-Counter.js)
- [Return YouTube Dislike](https://returnyoutubedislikeapi.com/)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
