<div align="center">

# ✦ efem360 YouTube Yorumcu İsimlerini Göster

**Gerekli ad bilgisi sayfada zaten mevcutsa desteklenen yorumcu ve canlı sohbet kullanıcı etiketlerini kanal adıyla değiştirmeye çalışan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Show-Commenter-Names.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Desteklenen Alanlar](#chapter-implementation-1)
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

YouTube yorumlarda ve canlı sohbette giderek daha fazla `@handle` biçimindeki kanal kullanıcı adlarını gösterir. Handle benzersiz kanal referansı olarak kullanışlıdır; ancak bazı kullanıcılar konuşma içinde kanalın görünen adını tercih eder.

efem360 YouTube Yorumcu İsimlerini Göster, desteklenen YouTube alanlarında handle yerine kanal adını göstermeye çalışır.

Script, sayfanın zaten sunduğu kanal adı bilgisine bağlıdır. Ayrı bir kanal dizini sorgulamaz ve gerekli veri bulunmadığında isim uydurmaz.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen yorumcu ve sohbet yazarı etiketlerini algılar.
- Handle görünümünü değiştirmek için kullanılabilir kanal adı verisini kullanır.
- Sayfa yüklendikten sonra eklenen yorum ve sohbet girdilerini işler.
- MutationObserver tabanlı öğe izleme kullanır.
- Listelenen YouTube, Music ve Studio alan adlarını destekler.
- Harici kanal adı API'si gerektirmez.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://music.youtube.com/*`, `https://studio.youtube.com/*` |
| Hariç tutulan sayfalar | `https://www.youtube.com/persist_identity`, `https://studio.youtube.com/persist_identity`, `https://studio.youtube.com/ytscframe`, `https://www.youtube.com/embed/*` |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Show-Commenter-Names.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Kullanıcı adı ve bilinen kanal adı bulunan yorumları aç.
2. **Beklenen sonuç.** Gösterilen adı ve çözümlenemeyen adların nasıl göründüğünü kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Desteklenen Alanlar

Meta veriler şunları içerir:

- YouTube.
- YouTube Music.
- YouTube Studio.

Açıklama, desteklenen canlı sohbet bağlamlarını da belirtir. Bazı kimlik, kalıcılık ve gömülü sayfalar userscript meta verileriyle açıkça hariç tutulmuştur.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript belge yapılandırmasındaki idle aşamasından sonra başlar.
2. Yeni eklenen öğeler için sayfayı gözlemler.
3. Desteklenen yazar/handle öğelerini belirler.
4. Geçerli sayfa bağlamında kanal adı bilgisinin bulunup bulunmadığını kontrol eder.
5. Kullanılabilir kanal adı bulunduğunda görüntülenen etiketi günceller.
6. Sayfa değiştikçe yeni oluşturulan yorum veya sohbet girdilerini işler.

Script yazar etiketinin görünümünü değiştirir. Kanalın gerçek handle değerini veya hesap kimliğini değiştirmez.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `music.youtube.com`, `studio.youtube.com` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Hariç tutulanlar | Kimlik kalıcılık sayfaları, Studio frame ve YouTube embed |
| Tanımlı harici API | Yok |
| Belgelenen kalıcı depolama | Yok |

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yorumcu İsimlerini Göster` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*` |
| Hariç tutulan adresler | `https://www.youtube.com/persist_identity`<br>`https://studio.youtube.com/persist_identity`<br>`https://studio.youtube.com/ytscframe`<br>`https://www.youtube.com/embed/*` |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Show_Commenter_Names` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`

Örnek DOM seçicileri: `#author-name`, `#banner-text .bold`, `span`, `#before-content-buttons > :last-child .ytSpecButtonShapeNextButtonTextContent`, `#author-name-v2`, `#message .bold`, `#text`, `.author-text`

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

- Script kanal veya hesap bilgisi toplamaz.
- Handle veya adları projeye ait bir sunucuya göndermez.
- Harici kanal sorgulama servisi tanımlamaz.
- Sayfada zaten bulunan bilgileri kullanır.
- Desteklenen yazar etiketlerinin görüntülenen metnini değiştirir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript YouTube, YouTube Music ve YouTube Studio alanlarını hedefler. Belirli kimlik kalıcılık sayfalarını, Studio frame rotasını ve gömülü YouTube oynatıcılarını hariç tutar.

Seçicileri ve veri çıkarımı mevcut yorum, sohbet ve yazar DOM yapılarına bağlıdır. Yalnızca handle gösteren ve kanal adı bilgisi sunmayan bir sayfada güvenilir dönüşüm yapılamaz.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Veri kullanılabilirliği:** Kanal adı sayfada bulunmalı veya sayfanın sunduğu veriden çıkarılabilmelidir.
2. **Alan farklılıkları:** Yorumlar, canlı sohbet, Music ve Studio yazar bilgisini farklı biçimde gösterebilir.
3. **Site değişiklikleri:** YouTube yazar öğelerini, etiketleri ve DOM yapısını değiştirebilir.
4. **Yalnızca sunum:** Script kanalları yeniden adlandırmaz veya hesap kimliğini değiştirmez.
5. **Harici sorgu yoktur:** Eksik adları ayrı bir servisten getirmez.
6. **Hariç tutulan sayfalar:** Meta veriler belirli kimlik ve gömülü bağlamları kapsam dışı bırakır.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Handle görünmeye devam ediyor**

- Geçerli sayfanın desteklenen alan adlarından biri olduğunu doğrulayın.
- Sayfanın kanal görünen adını sunup sunmadığını kontrol edin.
- Scripti etkinleştirdikten sonra sayfayı yenileyin.
- YouTube'un yazar öğesi yapısını değiştirip değiştirmediğini inceleyin.

**Bazı yorumlarda kanal adı, bazılarında handle görünüyor**

Script yalnızca kullanılabilir kanal adı verisi bulunduğunda etiketi değiştirebilir. Farklı YouTube alanları farklı bilgiler sunabilir.

**Kaydırdıktan sonra adlar eski hâline dönüyor**

Sonradan eklenen içerik gözlemlenmelidir. YouTube renderer'ı değiştirirse veya yazar öğelerini farklı bir yapıda eklerse gözlemcinin güncellenmesi gerekebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Kullanıcı adı ve bilinen kanal adı bulunan yorumları aç. Gösterilen adı ve çözümlenemeyen adların nasıl göründüğünü kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut meta verileri ve belgelenen davranışı açıklar. Her YouTube, Music, Studio veya canlı sohbet renderer'ında canlı doğrulama yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Handle ve görünen kanal adı ayrımını koruyun.
- İlgisiz metinden kanal adı çıkarsamayın.
- Desteklenen alan adı ve hariç tutma listesini yeniden kontrol edin.
- MutationObserver'ın işlenmiş etiketleri sürekli tekrar yazmadığını doğrulayın.
- Yeni alanlar veya veri kaynakları desteklendiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Desteklenen @handle etiketlerini mevcut kanal adlarıyla değiştirmek için ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Show-Commenter-Names.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Show-Commenter-Names.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
