<div align="center">

# ✦ efem360 YouTube Ülke Seçimi

**Seçilen YouTube ülke kodunu `gl` URL parametresine ve `PREF` çerezine uygulayan hafif bir userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360.readme.md)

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
  - [Desteklenen Ülke Kodları](#chapter-implementation-1)
  - [Çalışma Şekli](#chapter-implementation-2)
  - [Ülke Tercihi ve Arayüz Dili Farkı](#chapter-implementation-3)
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

YouTube, bölgeye özel içerikleri ve bazı yerelleştirilmiş keşif alanlarını etkileyen bir bölge tercihi kullanır. Bu userscript, istem tabanlı bir ülke seçici sunar ve seçilen ülke kodunu geçerli YouTube URL'sine ve `PREF` çerezine uygular.

Script ülke/bölge tercihini değiştirir. Arayüz dilini değiştirmez; bu tercih YouTube tarafından ayrı olarak `hl` parametresiyle yönetilir.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `GM_registerMenuCommand` |

Bu betik yalnızca kullanıcı yöneticisinin menü komutunu kaydetmek için `GM_registerMenuCommand` iznini ister.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Greasy Fork kurulumları dağıtım hizmetinin güncelleme mekanizmasını kullanır; geliştirme-main adresleri betiğe gömülmez.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Betik yöneticisi menüsünden ülke/bölge komutunu seç; ardından desteklenen normal tercih kodunu gir.
2. **Beklenen sonuç.** gl tercihini kontrol et ve bölgesel sonucu karşılaştır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Desteklenen Ülke Kodları

Mevcut kaynak kodu şu seçenekleri tanımlar:

| Kod | Ülke / bölge |
|---|---|
| TR | Türkiye |
| US | Amerika Birleşik Devletleri |
| GB | Birleşik Krallık |
| DE | Almanya |
| FR | Fransa |
| CA | Kanada |
| AU | Avustralya |
| JP | Japonya |
| KR | Güney Kore |
| IN | Hindistan |
| BR | Brezilya |
| MX | Meksika |
| ES | İspanya |
| IT | İtalya |
| NL | Hollanda |
| PL | Polonya |
| RU | Rusya |

Mevcut istem akışında yalnızca bu listedeki kodlar kabul edilir.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript YouTube sayfasında çalışır.
2. Kullanıcı betik yöneticisi menüsünden ülke seçimi komutunu çalıştırdığında istem gösterilir; başlangıçta gösterilmez.
3. Varsayılan seçim `TR` değeridir.
4. Giriş iptal edilir, boş bırakılır veya listede bulunmazsa script tercihi değiştirmeden durur.
5. Geçerli kod için geçerli URL üzerindeki `gl` sorgu parametresini ayarlar.
6. Mevcut `PREF` çerezini okur ve diğer anahtar/değer kayıtlarını korur.
7. Çerez içindeki `gl` değerini günceller.
8. Yalnızca tercih değiştiğinde çerezi yazar; URL veya tercih değiştiğinde normal gezinme yapar. Aynı seçim tekrarında işlem yapmaz.

YouTube'un yeni tercihi işleyebilmesi için normal sayfa gezinmesiyle yeniden yükleme yapılır.

<a id="chapter-implementation-3"></a>

### Ülke Tercihi ve Arayüz Dili Farkı

Script `gl` tercihini değiştirir:

- `gl`, ülke/bölge tercihini temsil eder.
- `hl`, arayüz dili tercihini temsil eder.

`gl` değerinin değiştirilmesi her öneri, trend, reklam veya arama sonucunun yalnızca seçilen ülkeye göre belirleneceğini garanti etmez. YouTube hesap, konum, geçmiş ve hizmete özgü başka sinyaller de kullanabilir.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.1` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM_registerMenuCommand` |
| Harici API | Yok |
| Kalıcı tercih | YouTube `PREF` çerezi |
| URL tercihi | `gl` |

Script standart tarayıcı URL ve çerez API'lerini ve kullanıcı tarafından açılan GM menü komutunu kullanır.

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Ülke Seçimi` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_registerMenuCommand` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector` |
| Güncelleme adresi | Distribution service / dağıtım hizmeti |
| İndirme adresi | Distribution service / dağıtım hizmeti |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `document.cookie`

Örnek DOM seçicileri: Sabit DOM seçicisi bulunmadı.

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

- Seçilen ülke kodu YouTube `PREF` çerezine yazılır.
- Aynı kod geçerli YouTube URL'sine `gl` olarak eklenir.
- Seçim projeye ait bir sunucuya gönderilmez.
- Hesap bilgisi toplanmaz.
- Harici ülke sorgulama servisi kullanılmaz.

Oluşan tercihi YouTube kendi hizmet davranışı ve politikaları doğrultusunda işler.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler `www.youtube.com` alan adını hedefler. Çerez `.youtube.com` alan adı için yazılır.

Script, YouTube'un `gl` URL parametresini ve `PREF` çerez biçimini tanımaya devam etmesine bağlıdır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Sabit seçenek listesi:** Yalnızca kaynak kodunda bulunan ülke kodları kabul edilir.
2. **İstem arayüzü:** Mevcut sürüm kalıcı seçim paneli yerine tarayıcının yerel istemini kullanır.
3. **Tercih, konum değildir:** Script YouTube bölge tercihini değiştirir; cihazın IP adresini veya fiziksel konumunu değiştirmez.
4. **Öneri değişkenliği:** YouTube ek hesap ve konum sinyalleri kullanabilir.
5. **Dil ayrıdır:** Arayüz dili `gl` değil, `hl` ile kontrol edilir.
6. **Çerez davranışı:** Tarayıcı çerez politikaları ve YouTube değişiklikleri tercihin kalıcılığını etkileyebilir.
7. **Bölgesel sonuç garantisi yoktur:** Seçilen kod her YouTube alanının yalnızca o bölgeye ait içerik göstermesini garanti etmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**İstem görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Standart bir YouTube sayfasında betik yöneticisinin ülke/bölge seçim komutunu açın.
- Başka bir scriptin veya tarayıcı ayarının yerel istemleri engelleyip engellemediğini kontrol edin.

**Ülke kodu reddediliyor**

Desteklenen ülke tablosundaki kodlardan birini aynen kullanın. Mevcut uygulama büyük harfli değer bekler.

**Tercih kalıcı olmuyor**

- YouTube için çerezlere izin verildiğini kontrol edin.
- Tarayıcının çıkışta site verilerini temizlemediğini doğrulayın.
- Yönlendirmeden sonra YouTube `PREF` çerezini inceleyin.

**İçerik hâlâ başka bir ülkeye ait görünüyor**

Script bir tercih ayarlar. YouTube hesap konumu, ağ konumu, izleme geçmişi ve başka sinyaller de kullanabilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

**1.0.1 kontrollü doğrulama:** Node üzerinden yalıtılmış taklit menü, URL ve çerez senaryoları 7/7 geçti. Eski sürümde sayfa açılışında istem/yazma/yeniden gezinme oluşuyordu; artık yalnızca açık seçimle işlem yapılır. Gerçek YouTube hesabı, site veya userscript yöneticisi kullanılmadı. Bu özellik coğrafi erişim engellerini, yaş sınırlarını veya abonelik koşullarını değiştirmez.


| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Farklı bir ülke seç ve etkilenen sayfayı yeniden aç. gl tercihini kontrol et ve bölgesel sonucu karşılaştır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak kodunu ve meta verileri açıklar. Her bölgenin test edildiği veya YouTube'un tercihi her hesapta aynı şekilde uygulayacağı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Desteklenen ülke listesini istem ve belge arasında eş zamanlı tutun.
- Mevcut `PREF` çerezindeki ilgisiz anahtar/değer kayıtlarını koruyun.
- `gl` değerini `hl` dil tercihinden ayrı tutun.
- YouTube değişikliklerinden sonra çerez alan adı ve gezinme davranışını yeniden kontrol edin.
- Ülke kodları veya kalıcılık davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Yalnızca kullanıcı menü komutuyla seçim; başlangıçta istem/yazma/yönlendirme yok. Aynı seçim etkisiz; GPL-3.0-only dağıtım metadata. |
| 1.0.0 | İstem, `gl` URL parametresi ve YouTube `PREF` çerezini kullanan ilk belgelenmiş ülke seçici. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. GPL-3.0-only lisanslıdır; depo lisansına ve betik metadata bilgisine bakın.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
