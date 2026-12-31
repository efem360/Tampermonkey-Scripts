<div align="center">

# ✦ efem360 YouTube Katıla Özel Videoları Gizle

**Masaüstü ve mobil YouTube düzenlerinde tanınan "Katıla özel" rozetini taşıyan video kartlarını gizleyen bir userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.2](https://img.shields.io/badge/Version-1.0.2-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360.readme.md)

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
  - [Algılama Kapsamı](#chapter-implementation-1)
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

Katıla özel videolar, mevcut izleyicinin erişimi olmasa bile YouTube akışlarında, arama sonuçlarında, oynatma listelerinde ve öneri alanlarında görünebilir.

efem360 YouTube Katıla Özel Videoları Gizle, desteklenen video kartı yapılarını tanınan Katıla özel rozeti için tarar ve eşleşen kartı gizler.

Script yalnızca görünür sayfa düzenini değiştirir. Kanal üyeliği sağlamaz, kısıtlı oynatmanın kilidini açmaz ve izleyicinin hesap izinlerini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen video kartlarında tanınan Katıla özel etiketlerini algılar.
- Masaüstü YouTube düzenlerinde eşleşen kartları gizler.
- Mobil YouTube düzenlerinde eşleşen kartları gizler.
- Birden fazla YouTube renderer yapısını destekler.
- Rozet metnini ve erişilebilirlik etiketi değerlerini kontrol eder.
- İlk sayfa yüklemesinden sonra eklenen içerikleri işler.
- Dinamik sayfa güncellemelerini takip etmek için MutationObserver kullanır.
- Kısıtlı kartların görünür kalma süresini azaltmak amacıyla erken çalışır.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.2` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Bu sürüm geliştirme dalına bağlı `@updateURL` veya `@downloadURL` tanımlamaz. Yayımlanan sürümler için kurulum kaynağının kendi güncelleme mekanizmasını kullanın.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. “Katıl’a özel” rozetli bir kartı normal kartla karşılaştır.
2. **Beklenen sonuç.** Tanınan üyelik kartı gizlenir ve normal kart görünür kalır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Algılama Kapsamı

Kaynak kodu; rich-item, video, grid, compact, playlist, reel ve yeni lockup tarzı yapılar ile mobil renderer varyantları dâhil çeşitli video kartı türlerini hedefler.

Her aday kart için script ilgili rozet alanını tanınan Katıla özel metni veya erişilebilir etiket değerleri açısından kontrol eder.

Kesin renderer kapsamı, mevcut kaynak seçicilerine ve YouTube'un sunduğu işaretlemeye bağlıdır.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. YouTube sayfa içerik kapsayıcısını gözlemler.
3. Desteklenen video kartı öğelerini belirler.
4. Rozet metnini ve erişilebilirlik etiketlerini kontrol eder.
5. Katıla özel rozeti tanınırsa ilgili kartı gizler.
6. MutationObserver kaydırma, gezinme ve akış güncellemeleri sırasında eklenen kartları işler.

Scriptin üyelik verisini harici bir servisten alması gerekmez. YouTube'un sayfada zaten görüntülediği rozet bilgisini kullanır.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Sürüm | `1.0.2` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Katıla Özel Videoları Gizle` |
| Sürüm | `1.0.2` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos` |
| Güncelleme adresi | Tanımlanmadı (kararlı yayın kaynağı üzerinden yönetilir) |
| İndirme adresi | Tanımlanmadı (kararlı yayın kaynağı üzerinden yönetilir) |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `ytd-rich-item-renderer`, `yt-lockup-view-model`, `[hidden]`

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

- Script hesap bilgisi toplamaz.
- Projeye ait bir sunucuyla iletişim kurmaz.
- Harici üyelik sorgulama API'si kullanmaz.
- Kanal veya video listesi saklamaz.
- YouTube sayfasında zaten bulunan etiketleri inceler.
- İşlemi eşleşen DOM öğelerini gizlemekle sınırlıdır.

Üyelik durumunu, video erişimini ve tarayıcıya gönderdiği bilgileri YouTube yönetmeye devam eder.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script masaüstü ve mobil YouTube web alan adlarıyla eşleşir.

YouTube'un mevcut renderer adlarına, rozet metinlerine, erişilebilirlik etiketlerine ve sayfa kapsayıcısı yapısına bağlıdır. Yeni bir kart renderer'ı veya değişen rozet etiketi, script güncellenene kadar tanınmayabilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Rozete bağımlılık:** Kart yalnızca script Katıla özel etiketini tanıyabilirse gizlenir.
2. **Üyelik kilidini açmaz:** Script Katıla özel videolara erişim sağlamaz.
3. **Hesap değişikliği yapmaz:** Abonelikleri, üyelikleri veya izinleri değiştirmez.
4. **Renderer kapsamı:** Yeni veya alışılmadık kart türleri desteklenmeyebilir.
5. **Dil farklılığı:** Rozet ifadesi arayüz diline veya YouTube değişikliklerine göre farklılaşabilir.
6. **Dinamik içerik:** Sonradan eklenen kartların gözlemlenip işlenmesi gerekir.
7. **Yalnızca görsel filtreleme:** Kartı gizlemek videoyu YouTube'dan kaldırmaz veya kullanılabilirliğini değiştirmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Katıla özel kartlar görünmeye devam ediyor**

- Userscript'in etkin olduğunu doğrulayın.
- Sayfayı yenileyin.
- Kartta görünür bir Katıla özel rozeti olup olmadığını kontrol edin.
- YouTube'un rozet metnini veya renderer yapısını değiştirip değiştirmediğini inceleyin.

**Normal bir video gizleniyor**

Script tanınan rozet metnine ve erişilebilirlik etiketlerine dayanır. Kartın görünür etiketini kontrol edin ve sayfa türü ile ilgili konsol ayrıntılarını bildirin.

**Kaydırdıktan sonra filtreleme duruyor**

YouTube dinamik renderer veya sayfa kapsayıcısını değiştirmiş olabilir. MutationObserver'ın değişiklikleri almaya devam ettiğini ve yeni kart türünün kapsandığını doğrulayın.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | “Katıl’a özel” rozetli bir kartı normal kartla karşılaştır. Tanınan üyelik kartı gizlenir ve normal kart görünür kalır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. 1.0.1 kaynak gövdesi ve 1.0.2 meta veri adayı, Firefox 162.0.2 üzerinde kontrollü yerel test sayfasında ayrı ayrı **6/6** geçti: İngilizce/Türkçe/Almanca ve mobil rozetler, normal/gizli/ilişkisiz kartlar, sonradan gelen metin/ARIA/rozet değişimleri, yeniden kullanılan kartlar, içerik kökü değişimi ve sahip olunan işaretlerin temizlenmesi. Gerçek YouTube hesabı, oynatma veya userscript yöneticisi ile yeni canlı kabul yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve algılama yaklaşımını açıklar. Her YouTube kart renderer'ının, dilin veya sayfa türünün canlı ortamda test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Masaüstü ve mobil renderer listelerini gerçek kaynakla eş zamanlı tutun.
- Geniş metin eşleştirmesi yerine açık rozet eşleştirmesini tercih edin.
- Yalnızca hedeflenen kartın gizlendiğini doğrulayın.
- YouTube arayüzü değiştiğinde yerelleştirilmiş rozet metinlerini yeniden kontrol edin.
- Kart gizleme ile üyelik erişimini aşma arasındaki ayrımı açık tutun.
- Renderer kapsamı veya eşleştirme kuralları değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Türkçe üyelik rozetleri tanınır ve önizleme modülü kapatılırken gözlemciler ile gizleme sınıfları temizlenir. |
| 1.0.2 | Mevcut çalışma mantığı korunur; iki dilli başlık/açıklama ve GPL-3.0-only meta verileri düzenlenir, geliştirme dalına bağlı güncelleme adresleri kaldırılır. |
| 1.0.0 | Masaüstü/mobil kart algılama ve dinamik Katıla özel filtreleme içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Copyright © 2026 Kemal Kalender (efem360).** Özgün proje kodu [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) kapsamında sunulur.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
