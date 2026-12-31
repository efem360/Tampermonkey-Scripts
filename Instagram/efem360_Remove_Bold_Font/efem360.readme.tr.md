<div align="center">

# ✦ efem360 Instagram Kalın Yazı Kaldırma

**Instagram'da hedeflenen metin öğelerinin yazı kalınlığını normal seviyeye getiren hafif bir CSS userscript'i.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Remove_Bold_Font/efem360.readme.md)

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
  - [Değiştirilen Öğeler](#chapter-implementation-1)
  - [Görsel Etki Alanı](#chapter-implementation-2)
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

Instagram; isimleri, başlıkları, etiketleri ve belirli arayüz öğelerini ayırt etmek için kalın yazı ağırlıkları kullanır. Bu userscript, hedeflenen öğelerin yazı kalınlığını `400` seviyesine getiren geniş kapsamlı bir CSS kuralı uygular.

Bu değişiklik görsel biçimlendirme ile sınırlıdır. Metni yeniden yazmaz, sayfa yapısını değiştirmez ve hesap verilerine müdahale etmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `GM_addStyle` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Betik açıkken ve kapalıyken gönderi açıklamasıyla bir iletişim kutusunu karşılaştır.
2. **Beklenen sonuç.** Hedeflenen kalın metin normal ağırlıkta ve okunabilir görünür.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Değiştirilen Öğeler

Eklenen stil sayfası aşağıdaki gruplara şu kuralı uygular:

`font-weight: 400 !important`

- `article` öğelerinin bütün alt öğeleri.
- `main` öğelerinin bütün alt öğeleri.
- `role="dialog"` niteliğine sahip öğelerin bütün alt öğeleri.
- Sayfanın tamamındaki `b` öğeleri.
- Sayfanın tamamındaki `strong` öğeleri.

`!important` bildirimi, Instagram'ın kendi stil sayfalarında tanımlanan birçok yazı kalınlığı kuralını geçersiz kılmak için kullanılır.

<a id="chapter-implementation-2"></a>

### Görsel Etki Alanı

Seçiciler bilinçli olarak geniş tutulduğu için etki yalnızca gönderi açıklamalarıyla sınırlı değildir. Şunları da etkileyebilir:

- Kullanıcı adları.
- Başlıklar.
- Düğme etiketleri.
- İletişim kutusu metinleri.
- Yorum metinleri.
- Hedeflenen kapsayıcılar içindeki diğer kalın öğeler.

Sonuç daha tutarlı bir yazı kalınlığıdır; ancak Instagram'ın özellikle vurguladığı bazı öğeler görsel ayırt ediciliğini kaybedebilir.

<a id="chapter-implementation-3"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. CSS stil sayfasını tanımlar.
3. Tampermonkey `GM_addStyle` fonksiyonunun kullanılabilir olup olmadığını kontrol eder.
4. Kullanılabiliyorsa CSS'i bu API üzerinden ekler.
5. Aksi durumda bir `style` öğesi oluşturup belgeye ekler.
6. Tarayıcı, sonradan eklenen eşleşen öğeler dâhil olmak üzere kuralları otomatik uygular.

CSS seçicileri yeni eklenen eşleşen öğelere de otomatik uygulandığından scriptin MutationObserver kullanması gerekmez.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `1.0.1` |
| Çalıştırma zamanı | `document-start` |
| Tanımlı izin | `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Harici kütüphane | Yok |
| Scriptin başlattığı ağ isteği | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Kalın Yazı Kaldırma` |
| İngilizce adı | `efem360 Instagram Remove Bold Font` |
| Lisans | `GPL-3.0` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Remove_Bold_Font` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js` |

#### Kaynakta Kullanılan Tarayıcı API'leri

Kaynak taramasında ayrıca listelenen bir tarayıcı API kalıbı bulunmadı.

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

#### DOM Entegrasyon Noktaları

Kaynakta sabit metin olarak tanımlanmış bir DOM seçicisi bulunmadı.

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

### İzinler ve Gizlilik

Userscript `GM_addStyle` iznini tanımlar ve yerel style öğesi kullanan bir yedek yöntem içerir.

Şu izinleri tanımlamaz:

- Alanlar arası istek.
- Sayfa bağlamında ağ isteği yakalama.
- Pano erişimi.
- Dosya indirme.
- Kalıcı userscript depolaması.

Script Instagram hesap bilgilerini toplamaz, iletmez veya saklamaz. Tek işlemi eşleşen Instagram sayfalarına CSS eklemektir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script, meta verilerinde tanımlanan standart Instagram web alan adlarıyla eşleşir ve çerçevelerde çalışmaz.

Kurallar yaygın anlamsal HTML öğelerine ve Instagram'ın mevcut sayfa yapısına bağlıdır. Instagram içeriği hedeflenen kapsayıcıların dışına taşırsa görsel etki değişebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Geniş seçiciler:** Kurallar yalnızca aşırı kalın görünen metinleri değil, seçili kapsayıcıların bütün alt öğelerini etkiler.
2. **Genel anlamsal seçiciler:** `b` ve `strong` öğeleri ana kapsayıcıların dışında da hedeflenir.
3. **Yalnızca görsel davranış:** Script gerçek metni veya hesap verisini değiştirmez.
4. **Yapılandırma yoktur:** Mevcut sürümde bölüm bazlı istisna veya ayar paneli bulunmaz.
5. **Kalıcı durum yoktur:** Kullanıcı tercihi saklanmaz.
6. **Site değişiklikleri:** DOM yapısındaki değişiklikler seçicilerin etki alanını değiştirebilir.
7. **Erişilebilirlik ve hiyerarşi:** Bilinçli olarak kalın gösterilen öğelerin normalleştirilmesi görsel vurguyu azaltabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Kalın yazılar hâlâ görünüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Instagram sayfasını yenileyin.
- Öğenin hedeflenen kapsayıcılardan birinin içinde veya `b`/`strong` öğesi olup olmadığını inceleyin.
- Başka bir stil sayfasının veya tarayıcı eklentisinin eklenen kuralı geçersiz kılıp kılmadığını kontrol edin.

**Bazı etiketler gereğinden ince görünüyor**

Bu durum geniş seçicilerin kapsadığı öğeler için beklenen sonuçtur. Instagram'ın özgün yazı kalınlığına dönmek için userscript'i devre dışı bırakın. Mevcut sürüm öğe bazlı kontrol sunmaz.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Betik açıkken ve kapalıyken gönderi açıklamasıyla bir iletişim kutusunu karşılaştır. Hedeflenen kalın metin normal ağırlıkta ve okunabilir görünür. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut CSS ve meta verileri açıklar. Her Instagram sayfasında veya tarayıcı yapılandırmasında canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme Notları

Scripti güncellerken:

- Seçici kapsamını açık tutun.
- Başlık, isim, düğme ve iletişim kutusu metinleri üzerindeki görsel etkiyi dikkate alın.
- Yalnızca CSS özelliği için ağ veya depolama izni eklemeyin.
- `GM_addStyle` kullanılamadığında yedek yöntemi doğrulayın.
- Hedef seçiciler veya stil davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Greasy Fork yayını

[Kararlı yayın ve sınama planı](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Remove_Bold_Font/GREASY-FORK.md). Bu kaynak adayı için dört ağsız otomatik regresyon geçti; 1.0.1 sürümü kararlı GitHub kaynağından [Greasy Fork’ta](https://greasyfork.org/scripts/613713) yayımlandı; bu sürüm için yeni bir gerçek betik yöneticisi kabul testi yapılmadı.

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Greasy Fork sürümü: GPL-3.0 ve İngilizce meta veriler; CSS davranışı değişmedi. Dört kontrollü test geçti; kararlı kaynaktan yayımlandı. |
| 1.0.0 | Hedeflenen metinleri 400 yazı kalınlığına getiren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kaynak kod](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Instagram/efem360_Remove_Bold_Font/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
