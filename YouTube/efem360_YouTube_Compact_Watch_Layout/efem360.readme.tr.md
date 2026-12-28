<div align="center">

# ✦ efem360 YouTube Kompakt İzleme Görünümü

**YouTube masaüstü izleme sayfasındaki öneri sütununu, küçük resim boyutlarını ve başlık tipografisini küçülterek daha kompakt hâle getiren CSS userscript'i.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Compact-Watch-Layout.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Düzen Değişiklikleri](#chapter-implementation-1)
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

YouTube izleme sayfasında önerilen videolar yan sütunda gösterilir. YouTube'un geçerli düzenine bağlı olarak bu sütundaki küçük resimler ve başlıklar istenenden fazla alan kaplayabilir.

efem360 YouTube Kompakt İzleme Görünümü, öneri kartlarının görsel kapladığı alanı azaltmak ve başlıklarını daha kompakt hâle getirmek için CSS düzenlemeleri uygular.

Script yalnızca sunumu değiştirir. Video oynatımını, önerileri, izleme geçmişini, hesap ayarlarını veya ağ isteklerini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- YouTube masaüstü izleme sayfasını hedefler.
- Öneri küçük resimlerinin görüntülenen boyutunu küçültür.
- Öneri başlıklarının tipografisini düzenler.
- Video verisini değiştirmek yerine CSS geçersiz kılmaları kullanır.
- Userscript başladığında stilleri uygular.
- Ayar paneli veya kullanıcı yapılandırması gerektirmez.
- Kalıcı tercih saklamaz.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Compact-Watch-Layout.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Aynı izleme sayfasında öneri sütununu aynı genişlikte karşılaştır.
2. **Beklenen sonuç.** Desteklenen küçük resimler ve başlıklar daha az yer kaplar.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Düzen Değişiklikleri

Kaynak kodu, YouTube'un yeni lockup metadata başlık yapısına kompakt tipografi uygular.

Başlık kuralı şu değerleri ayarlar:

- Yazı boyutu: `1.3rem`
- Satır yüksekliği: `1.4em`

Ek stil kuralları öneri küçük resimlerinin ve çevresindeki düzenin boyutlarını küçültür.

Kesin görsel sonuç YouTube'un mevcut öneri renderer'ına ve kullanılabilir ekran genişliğine bağlıdır.

<a id="chapter-implementation-2"></a>

### Çalışma Şekli

1. Userscript, belge yapılandırmasında belirtilen document-idle aşamasında başlar.
2. Bir style öğesi oluşturur.
3. Öneri küçük resimlerini ve başlık öğelerini hedefleyen CSS kurallarını ekler.
4. Tarayıcı kuralları eşleşen öğelere uygular.

Scriptin veri alması veya video oynatımını gözlemlemesi gerekmez.

<a id="chapter-implementation-3"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Kompakt İzleme Görünümü` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Compact_Watch_Layout` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `setInterval`

Örnek DOM seçicileri: Sabit seçici bulunmadı.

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

- Hesap bilgisi toplanmaz.
- Harici servisle iletişim kurulmaz.
- Script tarafından ağ isteği başlatılmaz.
- Tercih veya gezinme geçmişi saklanmaz.
- Yalnızca eşleşen YouTube sayfasına CSS eklenir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript `www.youtube.com` ile eşleşir ve masaüstü izleme sayfasının öneri yan sütunu için tasarlanmıştır.

Seçiciler YouTube'un mevcut küçük resim ve lockup metadata yapılarına bağlıdır. Mobil YouTube ve gömülü oynatıcı sayfaları desteklenen eşleşmeler arasında tanımlanmamıştır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **İzleme sayfası kapsamı:** Hedef masaüstü izleme sayfasıdır; YouTube'un bütün alanları değildir.
2. **Seçici bağımlılığı:** YouTube öneri renderer sınıflarını değiştirebilir.
3. **Ekran genişliği:** Kompakt düzen dar ekranlarda farklı görünebilir.
4. **Yalnızca görsel davranış:** YouTube'un hangi videoları önerdiğini değiştirmez.
5. **Yapılandırma yoktur:** Mevcut sürüm küçük resim veya yazı boyutu kontrolü sunmaz.
6. **Kalıcı ayar yoktur:** Kullanıcı tarafından seçilen düzen tercihi saklanmaz.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Yan sütun değişmiyor**

- Scriptin etkin olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- Geçerli sayfanın hedeflenen öneri düzenini kullandığını kontrol edin.
- YouTube'un küçük resim veya başlık sınıf adlarını değiştirip değiştirmediğini inceleyin.

**Yalnızca başlıklar veya küçük resimler değişiyor**

Stil sayfası ayrı düzen öğelerini hedefler. YouTube güncellemesi bir seçiciyi etkilerken diğerini değiştirmemiş olabilir.

**Düzen gereğinden kompakt**

YouTube'un varsayılan görünümüne dönmek için userscript'i devre dışı bırakın. Mevcut sürümde öğe bazlı ayar bulunmaz.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Aynı izleme sayfasında öneri sütununu aynı genişlikte karşılaştır. Desteklenen küçük resimler ve başlıklar daha az yer kaplar. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve CSS davranışını açıklar. Her YouTube düzeninde veya ekran boyutunda canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Stil sayfasını güncellerken:

- Küçük resim ve başlık kurallarını öneri yan sütunuyla sınırlı tutun.
- Ana video oynatıcısını veya ilgisiz sayfa kartlarını etkileyen geniş seçicilerden kaçının.
- Tipografiyi YouTube'un güncel lockup renderer'ına göre doğrulayın.
- Sonucu yaygın masaüstü ekran genişliklerinde yeniden kontrol edin.
- Seçiciler veya görsel değerler değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İzleme sayfası yan sütunu için ilk belgelenmiş kompakt stil düzenlemesi. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Compact-Watch-Layout.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Compact-Watch-Layout.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
