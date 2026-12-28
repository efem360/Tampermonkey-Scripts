<div align="center">

# ✦ efem360 YouTube Resim İçinde Resim Kontrolü

**YouTube video öğelerinde Resim İçinde Resim özelliğini devre dışı bırakan ve ilgili oynatıcı kontrolünü gizleyen küçük bir userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Picture-in-Picture-Control.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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

Resim İçinde Resim (PiP), videonun tarayıcıda ayrı ve yüzen bir pencerede gösterilmesini sağlar. Bazı kullanıcılar oynatmayı YouTube sayfası içinde tutmayı ve yanlışlıkla ayrı PiP penceresi açılmasını önlemeyi tercih eder.

efem360 YouTube Resim İçinde Resim Kontrolü, sayfada bulunan video öğelerinde PiP özelliğini devre dışı bırakır ve YouTube'un PiP oynatıcı düğmesini gizler.

Script normal video oynatmayı devre dışı bırakmaz veya oynatma kalitesini değiştirmez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Mevcut video öğelerinde `disablePictureInPicture` özelliğini ayarlar.
- `disablepictureinpicture` niteliğini ekler.
- İlk sayfa yüklemesinden sonra eklenen video öğelerini işler.
- Yeni eklenen öğeleri ve alt öğeleri incelemek için MutationObserver kullanır.
- YouTube oynatıcı PiP düğmesini CSS ile gizler.
- Ayar paneli veya kalıcı tercih gerektirmez.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Picture-in-Picture-Control.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Bir video aç, sonra YouTube içinde başka bir videoya geç.
2. **Beklenen sonuç.** İki videoda da PiP düğmesi gizli kalır ve normal oynatma çalışır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Çalışma Şekli

1. Userscript document-idle aşamasından sonra çalışır.
2. Mevcut `video` öğelerini bulur ve PiP özelliğini devre dışı bırakır.
3. Yeni eklenen öğeler için belgeyi gözlemler.
4. Yeni öğe eklendiğinde öğenin kendisini ve içindeki video öğelerini kontrol eder.
5. `.ytp-pip-button` seçicisini gizleyen CSS kuralı ekler.

Uygulama, tarayıcının video öğesi PiP özelliği ve niteliğini YouTube oynatıcı düğme stiliyle birlikte kullanır.

<a id="chapter-implementation-2"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

<a id="chapter-implementation-3"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Resim İçinde Resim Kontrolü` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Picture_in_Picture_Control` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `video`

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

- Hesap bilgisi toplanmaz.
- Harici servisle iletişim kurulmaz.
- Ağ isteği başlatılmaz.
- Kullanıcı tercihi saklanmaz.
- Video öğesi özellikleri ve oynatıcı düğmesinin görünürlüğü yerel olarak değiştirilir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script `www.youtube.com` alan adını hedefler. Tarayıcının HTML video öğesi PiP kontrollerini desteklemesine ve YouTube'un mevcut oynatıcı düğmesi sınıfına bağlıdır.

Diğer web siteleri ve eşleşen YouTube sayfası dışındaki yerel tarayıcı PiP kontrolleri hedeflenmez.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Tarayıcı desteği:** PiP davranışı tarayıcı uygulamasına bağlıdır.
2. **YouTube seçici bağımlılığı:** YouTube oynatıcı PiP düğmesini yeniden adlandırabilir veya değiştirebilir.
3. **Dinamik içerik:** Yeni video öğeleri gözlemci tarafından işlenmelidir.
4. **Sayfa kapsamı:** Script tüm tarayıcı medyasını değil, YouTube video öğelerini hedefler.
5. **Ayar yoktur:** Mevcut sürüm sayfa içinde aç/kapat kontrolü sunmaz.
6. **Yerel tarayıcı davranışı:** Script her tarayıcı düzeyindeki PiP giriş yolunu kontrol edeceğini garanti edemez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**PiP düğmesi hâlâ görünüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube sayfasını yenileyin.
- YouTube'un `.ytp-pip-button` sınıfını değiştirip değiştirmediğini kontrol edin.

**Video hâlâ PiP moduna geçiyor**

- Video öğesinin işlenip işlenmediğini doğrulayın.
- Başka bir eklentinin video öğesinin PiP özelliklerini değiştirip değiştirmediğini kontrol edin.
- Tarayıcıya özgü PiP davranışını inceleyin.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Bir video aç, sonra YouTube içinde başka bir videoya geç. İki videoda da PiP düğmesi gizli kalır ve normal oynatma çalışır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve uygulamayı açıklar. Her tarayıcı veya işletim sisteminde canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Video özelliği ve nitelik işlemlerini eş zamanlı tutun.
- Sonradan eklenen video öğelerinin işlendiğini doğrulayın.
- YouTube oynatıcı güncellemelerinden sonra PiP düğmesi seçicisini yeniden kontrol edin.
- Normal oynatma davranışını değiştirmekten kaçının.
- Tarayıcı API'si veya desteklenen alan adı kapsamı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Video öğesinde PiP kapatma, dinamik öğe gözlemi ve oynatıcı düğmesini gizleme özelliklerini içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Picture-in-Picture-Control.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Picture-in-Picture-Control.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
