<div align="center">

# ✦ efem360 Instagram Akış ve Gönderi Genişletici

**Instagram masaüstü arayüzündeki seçili içerik kapsayıcılarının mevcut ekran genişliğini daha fazla kullanmasını sağlayan CSS odaklı bir userscript.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](./efem360-Instagram-Feed-and-Post-Expander.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Düzenlenen Alanlar](#chapter-implementation-1)
  - [Scriptin Çalışma Şekli](#chapter-implementation-2)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-3)
  - [İzinler](#chapter-implementation-4)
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

Instagram; akış öğelerini, gönderi ayrıntılarını, açıklamaları, yorumları ve profil içeriklerini konumlandırmak için genişlik sınırları ve iç içe kapsayıcılar kullanır. Bazı masaüstü düzenlerinde bu sınırlar, içerik çevresinde kullanılmayan yatay alan bırakabilir.

efem360 Instagram Akış ve Gönderi Genişletici, seçili maksimum genişlik kurallarını gevşeten ve belirli içerik alanlarını kullanılabilir genişliğe taşıyan bir stil sayfası ekler.

Script yalnızca görsel sunumu değiştirir. Gönderi, açıklama, yorum, profil veya medya verilerinin kendisini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Instagram içerik kapsayıcılarındaki seçili maksimum genişlik sınırlarını gevşetir.
- Belirli akış ve gönderi kapsayıcılarına `width: 100%` uygular.
- Seçili makale/gönderi içeriklerini ve yorum alanlarını genişletir.
- Belirli gönderi yapılarında minimum genişlik kuralları uygular.
- Profil ve tekil gönderi düzenlerinde kullanılan bazı kapsayıcıları hedefler.
- DOM öğelerini sürekli yeniden düzenlemek yerine CSS stil sayfası kullanır.
- Kullanılabilir olduğunda `GM_addStyle`, aksi durumda yerel style öğesi kullanır.
- Stil kurallarının erken uygulanabilmesi için document-start zamanında çalışır.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-Instagram-Feed-and-Post-Expander.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Akışı, tekil gönderiyi ve profili aynı genişlikte karşılaştır.
2. **Beklenen sonuç.** Desteklenen içerik alanları genişler.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Düzenlenen Alanlar

Stil sayfası, Instagram arayüzündeki birden fazla öğe grubunu hedefler.

#### Akış ve Ana İçerik Kapsayıcıları

Seçili iç içe düzen kapsayıcılarına şu kurallar uygulanır:

- `max-width: inherit !important`
- `width: 100% !important`

Bu tanımlar, hedeflenen öğelerdeki bazı sabit veya sınırlandırılmış genişlikleri kaldırır.

#### Makale ve Gönderi İçerikleri

Stil sayfası, `article` öğelerinin belirli alt öğelerini hedefler ve desteklenen içerik yapılarında minimum genişlik veya tam genişlik kuralları uygular.

Amaç, gönderi ve ilişkili içerik alanlarına yatay olarak daha fazla yer sağlamaktır. Kesin görünüm Instagram'ın oluşturduğu DOM yapısına bağlıdır.

#### Profil ve Gönderi Görünümleri

Ek seçiciler, profil ve tekil gönderi bağlamlarında kullanılan bazı düzen kapsayıcılarını hedefler. Script yeni bir düzen paneli oluşturmaz ve gönderi verilerini ayrı bir arayüze taşımaz.

<a id="chapter-implementation-2"></a>

### Scriptin Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Instagram'a özgü seçicileri içeren bir CSS metni tanımlar.
3. `GM_addStyle` fonksiyonunun kullanılabilir olup olmadığını kontrol eder.
4. Kullanılabiliyorsa stil sayfasını userscript yöneticisi API'si üzerinden ekler.
5. Kullanılamıyorsa bir `style` öğesi oluşturur ve document head veya document element içerisine ekler.
6. Instagram'ın tek sayfa uygulaması tarafından daha sonra eklenenler dâhil, eşleşen öğelere tarayıcı CSS kurallarını uygular.

Stil sayfası sayfaya eklendikten sonra etkin kaldığı için aynı CSS tanımlarını tekrar uygulamak üzere sürekli DOM taraması yapılması gerekmez.

<a id="chapter-implementation-3"></a>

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

<a id="chapter-implementation-4"></a>

### İzinler

Meta veriler `GM_addStyle` iznini tanımlar. Kaynak kodu, yönetici API'sinin kullanılamadığı durumlar için yerel bir `style` öğesi oluşturan yedek yöntem de içerir.

Script depolama, pano, indirme, alanlar arası istek veya sayfa bağlamı erişim izni tanımlamaz.

<a id="chapter-implementation-5"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Akış ve Gönderi Genişletici` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Feed_and_Post_Expander` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js` |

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

### Gizlilik ve Veri İşleme

- Script Instagram hesap verilerini toplamaz.
- Gönderi veya profil içeriğini projeye ait bir sunucuya göndermez.
- Harici API çağırmaz.
- Uzak JavaScript yüklemez.
- Yerel veya uzak ayar deposu kullanmaz.
- Eşleşen sayfada CSS sunumunu değiştirir.

Instagram'ın kendi ağ ve veri işleme faaliyetleri bu stil sayfası tarafından değiştirilmez.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script, meta verilerde listelenen iki Instagram web alan adıyla eşleşir. Normal web arayüzü için tasarlanmıştır ve çerçevelerde çalışmaz.

CSS, Instagram'ın mevcut sınıf adlarına, iç içe kapsayıcılarına ve article yapısına bağlıdır. Bunlar web sitesinin uygulama ayrıntılarıdır ve önceden haber verilmeksizin değişebilir.

Stil sayfası ayrıca CSS `:has()` ilişkisel seçicisini kullanır. Bu seçiciyi içeren kuralların çalışması için tarayıcının ilgili CSS desteğine sahip olması gerekir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Seçici bağımlılığı:** Instagram sınıfının yeniden adlandırılması veya kaldırılması ilgili kuralın eşleşmesini engelleyebilir.
2. **Düzen farklılıkları:** Akış, profil, gönderi ve iletişim kutusu görünümleri farklı DOM yapıları kullanabilir.
3. **Duyarlı tasarım:** İçeriği genişletmek, her ekran genişliğinde ideal bir düzen garantilemez.
4. **İçerik değişikliği yapmaz:** Script yalnızca sunumu değiştirir; gönderi veya profil verisini değiştirmez.
5. **Ayar paneli yoktur:** Mevcut sürümde kullanıcıya açık bir yapılandırma arayüzü bulunmaz.
6. **Kalıcı tercih yoktur:** Kullanıcının seçtiği düzen ayarları saklanmaz.
7. **Gelecek uyumluluğu garanti edilmez:** Instagram sınıf adlarını ve düzenini istediği zaman değiştirebilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Sayfa genişliği değişmiyor**

- Scriptin etkin olduğunu doğrulayın.
- Etkinleştirdikten sonra Instagram'ı yenileyin.
- Açık sayfanın hedeflenen düzen yapılarından birini kullanıp kullanmadığını kontrol edin.
- Instagram'ın stil sayfasında kullanılan sınıf adlarını değiştirip değiştirmediğini inceleyin.

**Bazı alanlar genişliyor, bazıları genişlemiyor**

Kurallar sitedeki her kapsayıcıyı değil, belirli seçicileri hedefler. Instagram'ın farklı sayfa türleri farklı işaretleme yapıları kullanabilir.

**Düzen gereğinden fazla geniş görünüyor**

Instagram'ın özgün genişlik sınırlarına dönmek için userscript'i devre dışı bırakın. Mevcut sürümde bölüm bazlı genişlik ayarı yoktur.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Akışı, tekil gönderiyi ve profili aynı genişlikte karşılaştır. Desteklenen içerik alanları genişler. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak dosyasındaki CSS ve meta verileri açıklar. Seçicilerin her Instagram sayfa türünde veya tarayıcıda test edildiği iddiasında bulunmaz.

Kaynak kodu incelemesi, Instagram'ın güncel web sitesinde hedeflenen bütün sınıfların hâlâ kullanıldığını garanti etmez.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme Notları

Stil sayfasını güncellerken:

- Amaçlanan düzen alanına bağlı, dar kapsamlı seçicileri tercih edin.
- Seçicinin hâlâ doğru kapsayıcıyı tanımladığını doğrulayın.
- İlgisiz iletişim kutularını veya sayfa kontrollerini etkileyebilecek geniş kapsamlı kurallardan kaçının.
- `:has()` kurallarını desteklenen tarayıcılarda yeniden kontrol edin.
- Seçiciler, sayfa kapsamı veya stil davranışı değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Stil sayfasının yüklenmesini engelleyen JavaScript sözdizimi düzeltildi. |
| 1.0.0 | Instagram akış, gönderi ve profil içerik alanlarını genişletmek için ilk belgelenmiş stil sayfası. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-Instagram-Feed-and-Post-Expander.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-Instagram-Feed-and-Post-Expander.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
