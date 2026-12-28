<div align="center">

# ✦ efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle

**Desteklenen YouTube canlı yayın sayfalarında sohbet panelini otomatik kapatan ve tek sayfa gezinmesi sırasında bu tercihi yeniden uygulayan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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

Canlı sohbet paneli, canlı yayın açıldığında YouTube izleme sayfasının önemli bir bölümünü kaplayabilir. Bu userscript, desteklenen canlı yayın sayfalarını sohbet kapalı başlatmayı ve YouTube tam sayfa yenilemesi olmadan başka sayfaya geçtiğinde gizli durumu yeniden uygulamayı amaçlar.

Yalnızca sayfa düzenini değiştirir. Canlı sohbeti devre dışı bırakmaz, sohbet mesajlarını engellemez, hesap ayarlarını değiştirmez ve kullanıcının YouTube'un kendi kontrolleriyle paneli yeniden açmasını önlemez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen YouTube canlı sohbet bileşenlerini algılar.
- Sohbet panelini varsayılan olarak kapatır.
- YouTube sayfayı güncellediğinde sohbet bileşenini yeniden kontrol eder.
- Desteklenen tek sayfa gezinmesinde hedeflenen kapalı durumu korur.
- Kullanıcının YouTube'un yerel arayüzüyle sohbeti yeniden açmasına izin verir.
- Sohbet başlatmasını yakalamak için erken çalışır.
- Gömülü oynatıcı sayfalarını hariç tutar.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*` |
| Hariç tutulan sayfalar | `https://www.youtube.com/embed/*` |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Hide-Live-Chat-by-Default.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Sohbeti olan canlı yayını aç, sohbeti elle aç ve başka bir yayına geç.
2. **Beklenen sonuç.** Başlangıçtaki kapalı durumu ve elle müdahaleden sonraki davranışı kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. İlgili canlı sohbet bileşenini bekler veya gözlemler.
3. Desteklenen sohbet alanı kullanılabilir olduğunda kapalı/gizli durumu uygular.
4. YouTube yeni bir sohbet bileşeni oluşturduğunda durumun yeniden uygulanabilmesi için sayfa değişikliklerini izler.
5. Kullanıcı YouTube'un kendi arayüzüyle sohbeti yeniden açabilir.

Script sohbet hizmetini kaldırmaz ve sohbet mesajı ağ isteklerini yakalamaz.

<a id="chapter-implementation-2"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Hariç tutulan sayfa | `https://www.youtube.com/embed/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-3"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | `https://www.youtube.com/embed/*` |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: Ek API kalıbı bulunmadı.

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

- Script hesap veya sohbet bilgisi toplamaz.
- Mesajları veya sohbet içeriğini projeye ait sunucuya göndermez.
- Harici API çağırmaz.
- Sohbet geçmişi veya kullanıcı tercihi saklamaz.
- Tarayıcıda sohbet arayüzünün görünürlük durumunu değiştirir.

YouTube canlı sohbet hizmetini işletmeye ve mesajları normal şekilde işlemeye devam eder.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript standart YouTube web alan adını hedefler ve gömülü oynatıcı sayfalarını hariç tutar.

YouTube'un canlı sohbet bileşenine, mevcut kapatma kontrollerine ve gezinme yaşam döngüsüne bağlıdır. Bu bileşenlerdeki değişiklikler otomatik kapatmayı etkileyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Canlı yayın bağlamı:** Özellik YouTube canlı sohbeti içeren sayfalar için tasarlanmıştır.
2. **Gömülü sayfa hariçtir:** Gömülü oynatıcı sayfaları kapsama alınmaz.
3. **DOM bağımlılığı:** YouTube sohbet bileşenini veya kontrol etiketlerini değiştirebilir.
4. **Yalnızca görünürlük:** Script sohbet hizmetini kapatmaz veya mesajların gelmesini engellemez.
5. **Kullanıcı müdahalesi:** Kullanıcı YouTube'un yerel kontrolüyle paneli yeniden açabilir.
6. **Kalıcı ayar yoktur:** Mevcut sürüm kayıtlı aç/kapat tercihi sunmaz.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Sohbet açık kalıyor**

- Userscript'in etkin olduğunu doğrulayın.
- Canlı yayın sayfasını yenileyin.
- Sayfada beklenen canlı sohbet bileşeninin bulunduğunu kontrol edin.
- YouTube'un sohbet kapatma kontrolünü değiştirip değiştirmediğini inceleyin.

**Sohbet kapanıp tekrar açılıyor**

YouTube gezinme veya oynatıcı başlatma sonrasında sohbet bileşenini yeniden oluşturuyor olabilir. Scriptin yeni bileşeni tanıyıp kapalı durumu tekrar uygulaması gerekir.

**Sohbet yeniden açılamıyor**

YouTube'un yerel sohbet kontrolünü kullanın. Kontrol kullanılamıyorsa userscript'i geçici olarak devre dışı bırakıp sayfayı yenileyin.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Sohbeti olan canlı yayını aç, sohbeti elle aç ve başka bir yayına geç. Başlangıçtaki kapalı durumu ve elle müdahaleden sonraki davranışı kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve tanımlanan davranışı açıklar. Her canlı yayın düzeninde, tarayıcıda veya YouTube hesabında canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Destek bilinçli olarak eklenmedikçe gömülü sayfa hariç tutmasını koruyun.
- YouTube arayüzü değiştiğinde canlı sohbet bileşenini ve kapatma kontrolünü yeniden inceleyin.
- Scriptin sohbet isteklerini engellemek yerine görünürlüğü değiştirdiğinden emin olun.
- Tek sayfa gezinmesinde durumun yeniden uygulanmasını test edin.
- Sayfa kapsamı veya durum davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Varsayılan canlı sohbet kapatma ve gezinme sırasında durumu yeniden uygulama özelliğini içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Hide-Live-Chat-by-Default.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
