<div align="center">

# ✦ efem360 YouTube Duvarkağıdı Oluştur

**Kullanıcının bilgisayarından yerel bir JPEG görsel seçip YouTube sayfasına arka plan olarak uygulamasını sağlayan ve görseli projeye ait uzak bir sunucuya yüklemeyen userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Wallpaper-Creator.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Çalışma Şekli](#chapter-implementation-1)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-2)
  - [Kaynak Kod Düzeyinde Teknik Başvuru](#chapter-implementation-3)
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

efem360 YouTube Duvarkağıdı Oluştur, kullanıcının bilgisayarından bir görsel seçmesine ve bu görseli YouTube sayfalarının arka planı olarak kullanmasına olanak tanır.

Seçilen görsel JPEG data URL biçimine dönüştürülür ve userscript yöneticisinin değer depolama API'si üzerinden saklanır. Script görseli efem360 sunucusuna yüklemez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Userscript menü komutu üzerinden yerel dosya seçici açar.
- Mevcut uygulamada JPEG data URL kabul eder.
- Seçilen görseli sabit ve ekranı kaplayacak sayfa arka planı olarak uygular.
- Seçili YouTube uygulama kapsayıcılarını şeffaflaştırarak arka planın görünmesini sağlar.
- Görsel verisini userscript yöneticisi üzerinden saklar.
- Desteklenen sayfa yüklemelerinde kayıtlı duvarkağıdını geri yükler.
- Mevcut duvarkağıdını değiştirme veya temizleme yolu sunar.
- Saklanan veri uzunluğu için 2.600.000 karakterlik üst sınır uygular.
- Masaüstü ve mobil YouTube web alan adlarını destekler.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `GM.getValue`, `GM.setValue`, `GM.registerMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Wallpaper-Creator.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Yerel bir test görseli seç ve duvar kâğıdı olarak uygula.
2. **Beklenen sonuç.** Arka planı kontrol et ve kaldırma denetimiyle varsayılan görünüme dön.

<a id="chapter-usage-1"></a>

### Görsel Biçimi ve Boyutu

Mevcut kaynak kodu saklanan görseli JPEG data URL biçimine göre doğrular:

`data:image/jpeg;base64,...`

Kabul edilen azami veri uzunluğu 2.600.000 karakterdir.

Mevcut doğrulama kuralı diğer görsel MIME türlerini kabul etmez. Seçilen görsel beklenen JPEG data URL biçimine dönüştürülmezse uygulanmaz.

Pratik görsel boyutu sınırı; data URL uzunluğuna, tarayıcı depolama limitlerine ve userscript yöneticisinin depolama uygulamasına bağlıdır.

<a id="chapter-usage-2"></a>

### Kurulum ve Kullanım

1. Tanımlı GM depolama API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Yerel görsel seçmek için userscript menü komutunu kullanın.
6. Duvarkağıdını değiştirmek veya temizlemek için ilgili menü işlemini kullanın.

[Userscript kaynak kodunu aç / kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js)


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Userscript yöneticisi API'si üzerinden saklanan duvarkağıdı verisini okur.
3. JPEG data URL biçimini ve azami uzunluğu doğrular.
4. Özel bir style öğesi oluşturur veya günceller.
5. Stil görseli sabit, ortalanmış ve alanı kaplayacak arka plan olarak ayarlar.
6. Seçili YouTube uygulama kapsayıcılarını şeffaflaştırır.
7. Kullanıcı yeni görsel seçtiğinde script yeni veriyi saklar ve uygular.
8. Kullanıcı saklanan görseli temizleyerek varsayılan sayfa görünümüne dönebilir.

<a id="chapter-implementation-2"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM.getValue`, `GM.setValue`, `GM.registerMenuCommand`, eski GM depolama karşılıkları |
| Harici API | Yok |
| Kalıcı depolama | Userscript yöneticisi değer depolaması |

<a id="chapter-implementation-3"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Duvarkağıdı Oluştur` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM.getValue`<br>`GM.setValue`<br>`GM.registerMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Wallpaper_Creator` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `GM_getValue/GM_setValue`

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

### Depolama ve Gizlilik

- Seçilen görsel verisi userscript yöneticisi tarafından saklanır.
- Script görseli projeye ait sunucuya yüklemez.
- Harici görsel barındırma servisi tanımlamaz.
- Duvarkağıdı tarayıcı/userscript yöneticisi depolamasında yerel kalır.
- Duvarkağıdını temizleme işlemi scriptin depolama akışı üzerinden saklanan seçimi kaldırır.

Görsel data URL olarak saklanır. Bu, özgün sıkıştırılmış dosya boyutundan önemli ölçüde daha fazla depolama alanı kullanabilir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script masaüstü ve mobil YouTube web alan adlarını hedefler.

Userscript yöneticisinin depolama API'sine, tarayıcı dosya girişi desteğine, data URL işleme davranışına ve YouTube'un mevcut uygulama kapsayıcılarına bağlıdır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **JPEG doğrulaması:** Mevcut uygulama JPEG data URL kabul eder.
2. **Depolama boyutu:** Data URL yapılandırılmış azami uzunluğun altında olmalıdır.
3. **Yerel depolama kapsamı:** Görsel userscript yöneticisinde saklanır; proje bulut servisiyle eşitlenmez.
4. **Sayfa stili:** YouTube uygulama kapsayıcılarını ve arka plan stillerini değiştirebilir.
5. **Bellek/depolama kullanımı:** Büyük data URL'ler tarayıcı depolamasını ve belleğini tüketir.
6. **Uzak yükleme yoktur:** Script görseli harici görsel sunucusuna yüklemez.
7. **Otomatik dönüştürme garantisi yoktur:** Seçilen dosya doğrulama aşamasına beklenen JPEG data URL biçiminde ulaşmalıdır.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Duvarkağıdı görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Seçilen görselin JPEG olduğunu kontrol edin.
- Data URL'nin yapılandırılmış uzunluk sınırının altında olduğunu doğrulayın.
- Görseli seçtikten sonra YouTube'u yenileyin.

**Görsel reddediliyor**

Mevcut doğrulama JPEG base64 data URL bekler. Diğer MIME türleri veya aşırı uzun data URL'ler kabul edilmez.

**Arka plan sayfanın arkasında kalıyor**

YouTube uygulama kapsayıcılarını veya arka plan stillerini değiştirmiş olabilir. Mevcut kaynak seçicilerini ve sayfa DOM yapısını inceleyin.

**Tarayıcı verileri temizlendikten sonra görsel kayboluyor**

Görsel userscript yöneticisi üzerinden saklanır. Yöneticinin saklanan verilerini silmek kayıtlı duvarkağıdını da kaldırabilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Yerel bir test görseli seç ve duvar kâğıdı olarak uygula. Arka planı kontrol et ve kaldırma denetimiyle varsayılan görünüme dön. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve uygulamayı açıklar. Her görsel boyutunda, tarayıcı depolama yapılandırmasında veya userscript yöneticisinde canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- JPEG doğrulamasını ve azami veri uzunluğunu belgeyle eş zamanlı tutun.
- Harici yükleme açıkça eklenmedikçe yerel görsel işleme davranışını koruyun.
- Desteklenen userscript yöneticilerinde depolama API uyumluluğunu inceleyin.
- YouTube arayüz değişikliklerinden sonra kapsayıcı şeffaflığını yeniden kontrol edin.
- Desteklenmeyen dosya türlerinin sessizce saklanmasını önleyin.
- Görsel biçimi, boyutu veya depolama davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş yerel görsel seçimi, saklama ve arka plan olarak uygulama davranışı. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Wallpaper-Creator.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Wallpaper-Creator.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
