<div align="center">

# ✦ efem360 YouTube Beğenmeme Sayılarını Göster

**Return YouTube Dislike servisinden tahmini beğenmeme verisini alıp desteklenen YouTube video ve Shorts sayfalarında Beğen kontrollerinin yanında gösteren userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360.readme.md)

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
  - [Veri Kaynağı](#chapter-implementation-1)
  - [Video Kimliği İşleme](#chapter-implementation-2)
  - [Gösterge Konumu](#chapter-implementation-3)
  - [İstek ve Önbellek Davranışı](#chapter-implementation-4)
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

YouTube'un standart arayüzü videolar için beğenmeme sayılarını herkese açık biçimde göstermez. Return YouTube Dislike, kendi verisi ve yöntemi üzerinden bağımsız tahminler sunar.

efem360 YouTube Beğenmeme Sayılarını Göster, bu tahmini alır ve desteklenen YouTube video ile Shorts sayfalarında Beğen kontrollerinin yanına sayı göstergesi ekler.

Görüntülenen değer resmi YouTube sayısı değildir. Gerçek beğenmeme sayısından farklı olabilir ve harici serviste verisi bulunmayan videolarda kullanılamayabilir.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Geçerli video kimliğini izleme URL'sinden veya Shorts rotasından çıkarır.
- İstek göndermeden önce video kimliği biçimini doğrular.
- Return YouTube Dislike servisinden beğenmeme verisi ister.
- Dönen tahmini YouTube Beğen kontrollerinin yanında gösterir.
- Standart izleme sayfalarını ve Shorts'u destekler.
- Alınan sonuçları geçerli sayfa oturumu boyunca bellekte önbelleğe alır.
- Gezinme farklı bir videoya geçtiğinde göstergeyi yeniden oluşturur.
- Sayfa yeniden çizildiğinde yinelenen göstergeleri önler.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Hariç tutulan sayfalar | `*://music.youtube.com/*` |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Greasy Fork kurulumları dağıtım hizmetinin güncelleme mekanizmasını kullanır; geliştirme-main adresleri betiğe gömülmez.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Beğenmeme servisi erişilebilirken bir video ve bir Short aç.
2. **Beklenen sonuç.** Tahmini değeri iki görünümde de kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Veri Kaynağı

Script şu servisi kullanır:

`https://returnyoutubedislikeapi.com`

API, YouTube ve efem360'dan bağımsız harici bir servistir.

Script video kimliğini kullanarak ilgili oy verisini ister. Yanıt tahmini beğenmeme sayısını göstermek için kullanılır.

<a id="chapter-implementation-2"></a>

### Video Kimliği İşleme

Kaynak kodu video kimliğini şu alanlardan çıkarır:

- Standart izleme sayfalarında `v` sorgu parametresi.
- Shorts sayfalarında `/shorts/` sonrasındaki rota bölümü.

İstek göndermeden önce kimliği YouTube video kimlikleri için beklenen 11 karakterlik karakter kümesine göre doğrular.

Geçersiz veya eksik kimlikler API isteğinde kullanılmaz.

<a id="chapter-implementation-3"></a>

### Gösterge Konumu

Script, desteklenen YouTube seçicileri üzerinden Beğen/beğenmeme kontrol alanını arar.

Uygun bir bağlantı noktası bulunduğunda tahmini mevcut Beğen kontrollerinin yakınına ekler. YouTube kontrol yapısını değiştirirse seçiciler güncellenene kadar gösterge yerleştirilemeyebilir.

<a id="chapter-implementation-4"></a>

### İstek ve Önbellek Davranışı

**Veri kaynağı ve gizlilik:** Görünen `≈` işareti bunun tahmin olduğunu belirtir; `RYD` bağlantısı doğrudan [Return YouTube Dislike](https://www.returnyoutubedislike.com/) projesine gider. Betik etkin olduğunda yalnızca geçerli izleme/Shorts video ID'si, [resmî GET API'sine](https://www.returnyoutubedislike.com/docs/fetching) gönderilir. Kimlik bilgileri ve sayfa referansı gönderilmez (credentials omit/no-referrer); servis normal bağlantıda IP gibi ağ meta verilerini görebilir. Oy, hesap işlemi, kişisel video dosyası veya medya isteği yoktur. Bu üçüncü taraf sorgusunu istemiyorsanız betiği kullanmayın veya devre dışı bırakın.

**İstek sınırı:** Aynı ID'nin eşzamanlı isteği birleştirilir; başarılı veriler 15 dakika, hatalar bir dakika ve en fazla 256 sonuç bellekte tutulur. Her sayfa bağlamında en az iki saniye aralık, 24 saatte 9.000 istek üst sınırı, 10 saniye zaman aşımı uygulanır. 429 yanıtı en az 60 saniye veya sunucunun Retry-After süresi boyunca yeni istekleri durdurur. Yönlendirme kabul edilmez. [API kullanım koşulları ve atıf](https://github.com/Anarios/return-youtube-dislike#api-documentation).


- API isteği geçerli video kimliği için yapılır.
- Sonuçlar bellek içi `Map` içinde önbelleğe alınır.
- Önbellek geçerli sayfa yürütmesiyle sınırlıdır; kalıcı kullanıcı veritabanı değildir.
- Gezinme geçerli videoyu değiştirdiğinde script yeni kimliği kontrol eder ve göstergeyi günceller.
- Sayfa gözlemcisi YouTube kontrol alanını yeniden oluşturduğunda göstergenin tekrar eklenmesini sağlar.

<a id="chapter-implementation-5"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Hariç tutulan alan | YouTube Music |
| Sürüm | `1.0.1` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici servis | Return YouTube Dislike |
| Kalıcı depolama | Yalnızca bellek içi önbellek |

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Beğenmeme Sayılarını Göster` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | `*://music.youtube.com/*` |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts` |
| Güncelleme adresi | Distribution service / dağıtım hizmeti |
| İndirme adresi | Distribution service / dağıtım hizmeti |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setTimeout`

Örnek DOM seçicileri: `#segmented-like-button`, `ytd-segmented-like-dislike-button-renderer #top-level-buttons-computed`, `#top-level-buttons-computed`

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

### Gizlilik ve Harici İletişim

- Script hesap kimlik bilgilerini toplamaz.
- Verileri efem360 sunucusuna göndermez.
- Oy verisini istemek için geçerli video kimliğini Return YouTube Dislike servisine gönderir.
- Kullanıcının izleme geçmişini yüklemez.
- Alınan değerleri geçerli sayfa oturumu boyunca bellekte tutar.

Video kimliği harici Return YouTube Dislike servisine açıklanır. Bu servisin gizlilik ve kullanılabilirlik bilgilerini ayrıca inceleyin.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler masaüstü ve mobil YouTube web sayfalarını hedefler ve YouTube Music'i hariç tutar.

Script şu unsurlara bağlıdır:

- YouTube'un mevcut video URL biçimleri.
- Beğen kontrolünün DOM yapısı.
- Return YouTube Dislike servisinin kullanılabilirliği ve yanıt biçimi.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Tahmini veri:** Beğenmeme değerleri resmi YouTube sayısı değil, Return YouTube Dislike tahminidir.
2. **Harici servis:** Sonuçlar üçüncü taraf API'nin kullanılabilirliğine bağlıdır.
3. **Veri kapsamı:** Bazı videolar için tahmin bulunmayabilir.
4. **DOM bağımlılığı:** YouTube Beğen kontrolü seçicilerini değiştirebilir.
5. **Rota bağımlılığı:** Video kimliği beklenen URL biçiminde bulunmalıdır.
6. **Hesap değişikliği yoktur:** Script veri gösterir; videoyu beğenmez veya beğenmezlik işlemi yapmaz.
7. **Kalıcı önbellek yoktur:** Sayfa bağlamı kapandığında bellek içi önbellek kaybolur.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Beğenmeme sayısı görünmüyor**

- Video kimliğinin geçerli olduğunu doğrulayın.
- Return YouTube Dislike servisinde video için veri bulunup bulunmadığını kontrol edin.
- API isteğine ilişkin tarayıcı ağ hatalarını inceleyin.
- YouTube'un Beğen kontrol kapsayıcısını değiştirip değiştirmediğini kontrol edin.

**Sayı başka bir kaynaktan farklı**

Görüntülenen değer bağımsız bir tahmindir. YouTube'un iç sayısıyla aynı olacağı garanti edilmez.

**Geçişten sonra gösterge kayboluyor**

YouTube Beğen kontrol alanını yeniden oluşturmuş olabilir. Gözlemcinin sayfayı tekrar işlemesi gerekir; seçici değişiklikleri script güncellemesi gerektirebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

**1.0.1 kontrollü doğrulama:** Node üzerinde sentetik DOM, taklit API ve sanal zamanlama ile 13/13 senaryo geçti. Eski sürümde geç oluşturulan veya değiştirilen kontrolün rozeti dolmuyor, kopyalarda eski rozet kalabiliyordu. Yeni sürüm geç bağlama, aynı video kontrol değişimi, kopya temizliği, hızlı video geçişi, geç Shorts ankrajı, yanlış ID yanıtı, 429 beklemesi, kimlik bilgisi/referans gönderilmemesi ve izleme dışı URL'de istek olmamasını doğruladı. Gerçek YouTube, RYD servisi, hesap, medya veya userscript yöneticisi testi yapılmadı.


| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Beğenmeme servisi erişilebilirken bir video ve bir Short aç. Tahmini değeri iki görünümde de kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve API entegrasyonunu açıklar. Her videoda veri bulunduğu veya harici tahminin her durumda doğru olduğu iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Video kimliği doğrulamasını sıkı tutun.
- Harici API'nin bağımsız veri kaynağı olduğunu açıkça belirtin.
- Tahmini resmi YouTube sayısı olarak tanımlamayın.
- API yanıt biçimini ve Beğen kontrolü seçicilerini yeniden kontrol edin.
- Önbelleğin video kimliğine göre anahtarlanmasını sağlayın.
- Uç nokta veya desteklenen rota davranışı değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Geç bağlanan kontrol/SPA ve kopya rozet düzeltmesi; saydam tahmin ve servis atfı, istek sınırı ve yanıt doğrulaması, GPL-3.0-only. |
| 1.0.0 | Video kimliği doğrulama, Return YouTube Dislike sorgusu, bellek içi önbellek ve Beğen alanı göstergesini içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Return YouTube Dislike bağımsız bir üçüncü taraf servisidir. GPL-3.0-only lisanslıdır; depo lisansına ve kaynak metadata bilgisine bakın.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js)
- [Return YouTube Dislike](https://www.returnyoutubedislike.com/)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
