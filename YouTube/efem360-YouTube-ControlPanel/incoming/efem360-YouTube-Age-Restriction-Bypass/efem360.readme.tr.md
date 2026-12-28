<div align="center">

# ✦ efem360 YouTube Yaş Sınırı Atlama

**Belirli yaş kısıtlamalı veya uyarı ekranıyla sınırlandırılmış YouTube videoları için alternatif oynatma yolu denemeyi amaçlayan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Age-Restriction-Bypass.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Genel Çalışma Şekli](#chapter-implementation-1)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-2)
  - [Üst Proje Atfı](#chapter-implementation-3)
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

YouTube bazı videolara yaş kontrolü veya uyarı ekranı uygulayabilir. Bu userscript, desteklenen bir kısıtlı video bağlamını algıladığında alternatif oynatma akışı kullanmayı dener.

Kaynak kodu, harici Simple YouTube Age Restriction Bypass projesinin dönüştürülmüş userscript uyarlamasıdır. Gerektiğinde mantığını sayfa bağlamına aktarmaya çalışır ve alternatif oynatma istek yolları kullanır.

Bu resmi bir YouTube özelliği değildir. Her kısıtlı videonun oynatılacağını garanti etmez; kullanıcının yaşını, hesap durumunu, konumunu veya erişim hakkını değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Davranış

- Desteklenen yaş kısıtlamalı veya uyarı ekranlı oynatma bağlamlarını algılar.
- Uygun olduğunda alternatif oynatma yolu dener.
- Standart YouTube, mobil YouTube, YouTube Music ve gömülü oynatıcı alan adlarında çalışmayı amaçlayan mantık içerir.
- Userscript sanal alanı kısıtlamalarıyla uyumluluk için sayfa bağlamına enjeksiyon mantığı kullanır.
- Mevcut proje belgelerine göre seçili tercih/durum değerlerini localStorage alanında saklar.

Kesin sonuç mevcut kaynak uygulamasına, alternatif yolun kullanılabilirliğine ve YouTube'un sunucu tarafı kontrollerine bağlıdır.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://www.youtube-nocookie.com/*`, `https://m.youtube.com/*`, `https://music.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.

<a id="chapter-requirements-1"></a>

### Desteklenen Web Bağlamları

Meta veriler şu alan adlarını içerir:

- `www.youtube.com`
- `www.youtube-nocookie.com`
- `m.youtube.com`
- `music.youtube.com`

Script, istek ve oynatıcı kancalarının sayfa başlatması tamamlanmadan kurulabilmesi için `document-start` zamanında çalışır.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Age-Restriction-Bypass.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Hesabında zaten erişilebilir olan bir videonun oynatımını karşılaştır.
2. **Beklenen sonuç.** Desteklenen sayfada normal oynatmayı kontrol et ve bildirilen harici alan adlarını incele.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Genel Çalışma Şekli

1. Userscript eşleşen YouTube alan adında erken çalışır.
2. Sayfa bağlamında mı yoksa izole userscript bağlamında mı çalıştığını kontrol eder.
3. Gerektiğinde çalışma kodunu sayfa penceresine aktarmayı dener.
4. İlgili video/oynatıcı istek akışını izler.
5. Desteklenen bir kısıtlama koşulu algılanırsa alternatif yol üzerinden oynatma elde etmeye çalışır.
6. Alternatif yol kullanılabilir durumdaysa tarayıcı dönen medya/oynatıcı yanıtını yükler.

Script video dosyalarını kendisi barındırmaz.

<a id="chapter-implementation-2"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `www.youtube-nocookie.com`, `m.youtube.com`, `music.youtube.com` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici bağımlılık | Kaynağın kullandığı alternatif oynatma/proxy altyapısı |
| Kalıcı durum | Tarayıcı `localStorage` |

Userscript meta verileri GM API izni tanımlamaz. Kaynak kodunda sayfa bağlamına enjeksiyon mantığı bulunur.

<a id="chapter-implementation-3"></a>

### Üst Proje Atfı

Kaynak kodundaki açıklamalar, temel uygulamanın [Simple YouTube Age Restriction Bypass](https://github.com/zerodytrash/Simple-YouTube-Age-Restriction-Bypass) projesinin dönüştürülmüş sürümü olduğunu belirtir. Bu deponun lisans bilgileriyle birlikte ilgili projenin lisans ve bildirimlerini de inceleyin.

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yaş Sınırı Atlama` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://www.youtube-nocookie.com/*`<br>`https://m.youtube.com/*`<br>`https://music.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `XMLHttpRequest`, `setInterval`, `setTimeout`, `local/session storage`

Kaynakta tanımlanan örnek DOM seçicileri: `:scope > div`, `:scope > *`, `.notification-action-response-text`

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

### Harici İstekler ve Gizlilik

Kaynak, yalnızca YouTube'un standart oynatma yoluna dayanmak yerine alternatif oynatma altyapısı kullanır.

Bunun gizlilik ve güven açısından sonuçları vardır:

- Alternatif oynatma akışında video kimlikleri ve istek meta verileri üçüncü taraf altyapıya gönderilebilir.
- Üçüncü taraf proxy efem360 projesinin kontrolünde değildir.
- Proxy kullanılamaz hâle gelebilir, davranışını değiştirebilir veya geçerli istek biçimini desteklemeyi bırakabilir.
- Userscript, üçüncü tarafın saklama veya işleme uygulamaları hakkında garanti vermez.

Kurulumdan önce mevcut kaynak kodunu ve iletişim kurduğu hedefleri inceleyin. Bütün oynatma isteklerinin YouTube içinde kaldığını varsaymayın.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Sınırlamalar ve Uyumluluk

1. **Erişim garantisi yoktur:** Alternatif yol bazı videolarda başarısız olabilir.
2. **Hizmet bağımlılığı:** Script harici altyapının kullanılabilirliğine bağlıdır.
3. **YouTube değişiklikleri:** Oynatıcı API'leri, istek biçimleri, kimlik doğrulama kontrolleri ve alan adı davranışları değişebilir.
4. **Hesap ve bölge kısıtlamaları:** Script hesap, bölge, hak sahibi veya sunucu tarafı kısıtlamalarının aşılacağını garanti etmez.
5. **Tarayıcı uyumluluğu:** Sayfa bağlamına enjeksiyon ve medya oynatma davranışı tarayıcıya ve userscript yöneticisine göre değişebilir.
6. **Gizlilik ödünleşimi:** Alternatif oynatma video kimliklerini veya istek ayrıntılarını üçüncü taraf servislere açıklayabilir.
7. **Video barındırma yoktur:** Script video dosyalarını barındırmaz veya kalıcı olarak saklamaz.
8. **Koşullar ve yerel hukuk:** Kullanıcılar geçerli platform koşullarını ve yerel yasal gereklilikleri değerlendirmekle sorumludur.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Video hâlâ yaş veya uyarı ekranı gösteriyor**

- Scriptin geçerli alan adında etkin olduğunu doğrulayın.
- Etkinleştirdikten sonra sayfayı yenileyin.
- Alternatif oynatma servisinin kullanılabilir olduğunu kontrol edin.
- Tarayıcı konsolunda istek veya enjeksiyon hatalarını inceleyin.

**Oynatma başlıyor ancak sonradan başarısız oluyor**

Alternatif yol değişmiş veya geçerli videoyu desteklemiyor olabilir. YouTube oynatma yanıt biçimini de değiştirebilir.

**Gömülü videoda etkisi yok**

Gömülü sayfanın meta verilerde tanımlı alan adlarından birini kullandığını doğrulayın. Bazı gömülü veya üçüncü taraf sarmalayıcılar eşleşmeyebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Hesabında zaten erişilebilir olan bir videonun oynatımını karşılaştır. Desteklenen sayfada normal oynatmayı kontrol et ve bildirilen harici alan adlarını incele. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve genel davranışı açıklar. Alternatif oynatma yolunun her kısıtlı video, tarayıcı, hesap veya bölgede test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Güvenlik ve Bakım Notları

Bu script oynatma istekleriyle ve alternatif altyapıyla etkileşime girdiğinden:

- Yeni sürümü etkinleştirmeden önce harici hedefleri inceleyin.
- İlgisiz izinler eklemeyin.
- Üçüncü taraf bağımlılık açıklamalarını güncel tutun.
- Tarayıcı/userscript yöneticisi güncellemelerinden sonra sayfa bağlamına enjeksiyon yolunu yeniden kontrol edin.
- Kesin oynatma veya evrensel uyumluluk iddiasında bulunmayın.
- Harici yol veya depolama davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Desteklenen YouTube alan adları için ilk belgelenmiş efem360 userscript uyarlaması. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Age-Restriction-Bypass.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Age-Restriction-Bypass.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
