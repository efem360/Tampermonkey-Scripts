<div align="center">

# ✦ efem360 YouTube Hız Kontrol Paneli

**YouTube oynatıcı çubuğuna 0.5x adımlarla oynatma hızı kontrolleri ekleyen userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360.readme.md)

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

YouTube'un yerleşik hız menüsü sınırlı sayıda oynatma hızı seçeneği sunar. Bu userscript oynatıcı çubuğuna kompakt bir hız kontrolü ekleyerek izleyicinin 0.5x ile 5.0x arasında seçim yapmasını sağlar.

Seçilen değer geçerli HTML video öğesine `playbackRate` özelliği üzerinden uygulanır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- YouTube oynatıcı çubuğuna oynatma hızı kontrolü ekler.
- 0.5x adımlarla on hız değeri sunar.
- 0.5x ile 5.0x aralığını destekler.
- Gösterilen varsayılan hız 1.0x'tir; kullanıcı seçim yapana kadar başlangıçtaki video hızı zorlanmaz.
- Seçilen hızı geçerli video öğesine uygular.
- Hız değiştiğinde görünür kontrol durumunu günceller.
- Oynatıcı değişikliklerini izler, yinelenen kontrolü önler ve geçerli video öğesi değiştiğinde seçilen varsayılan dışı hızı yeniden uygular.
- Harici API veya kalıcı depolama gerektirmez.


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
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Greasy Fork kurulumu yayın kanalını kullanır. GitHub'daki `greasyfork-stable` dalı yayın kaynağıdır; geliştirme dalı `main` güncelleme kanalı değildir. Betik sabit güncelleme/indirme adresi tanımlamaz; yönetici kurulum kaynağına göre güncellemeleri yönetir.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Standart oynatıcısı olan bir YouTube sayfasını aç ve oynatıcı çubuğunun sağındaki kontrollerin görünmesini bekle.
2. **−** veya **+** düğmeleriyle hızı 0.5x adımlarla değiştir. Aralık 0.5x–5.0x'tir.
3. Gösterilen hız değerine tıklayarak 1.0x'e dön. Aynı sayfa oturumunda geçerli video değişirse veya oynatıcı 1.0x'e dönerse seçili varsayılan dışı hız yeniden uygulanır.

<a id="chapter-usage-1"></a>

### Kullanılabilir Hızlar

| Değer | Oynatma hızı |
|---|---|
| 0.5x | Yarım hız |
| 1.0x | Normal hız |
| 1.5x | 1,5 kat |
| 2.0x | İki kat |
| 2.5x | 2,5 kat |
| 3.0x | 3 kat |
| 3.5x | 3,5 kat |
| 4.0x | 4 kat |
| 4.5x | 4,5 kat |
| 5.0x | 5 kat |

Hız listesi kaynak kodunda tanımlanmıştır. Varsayılan indeks 1.0x değerini gösterir.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Geçerli video öğesini bulur.
3. Oynatıcı arayüzüne hız kontrolü ekler.
4. İzleyici bir hız seçtiğinde script seçili indeksi günceller.
5. İlgili değeri `video.playbackRate` özelliğine atar.
6. Görünür hız göstergesini günceller.
7. Betik güncel video öğesini izler, eski hız değişikliği dinleyicisini kaldırır, bekleyen sıfırlamaları iptal eder ve yeni video öğesine bağlanır.

Script tarayıcının mevcut video öğesini kontrol eder. Medya dosyasını dönüştürmez veya değiştirmez.

<a id="chapter-implementation-2"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.1` |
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
| Script adı | `efem360 YouTube Hız Kontrol Paneli` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel` |
| Güncelleme adresi | Belirtilmemiş; kurulum kaynağı tarafından yönetilir |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setTimeout`

Örnek DOM seçicileri: `video`, `.ytp-right-controls`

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
- Oynatma tercihi kalıcı olarak saklanmaz.
- Geçerli video öğesinin oynatma hızı özelliği değiştirilir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Userscript `www.youtube.com` alan adını hedefler ve mevcut oynatıcı çubuğu DOM yapısına ve HTML video öğesine bağlıdır.

Tarayıcı medya uygulamaları çok yüksek oynatma hızlarına pratik sınırlar koyabilir. Bir hız seçeneğinin gösterilmesi her video/tarayıcı birleşiminde o hızda sorunsuz oynatma garantisi vermez.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Oynatıcı bağımlılığı:** YouTube oynatıcı çubuğunu veya kontrol ekleme noktalarını değiştirebilir.
2. **Tarayıcı sınırları:** Yüksek hızlar tarayıcı veya medya hattı tarafından kısıtlanabilir.
3. **Video değişimi:** Betik geçerli video öğesini izler ve yeniden bağlanır; farklı medya öğeleri içeren oynatıcı düzenleri ek uyarlama gerektirebilir.
4. **Kalıcı hız yoktur:** Seçilen değer yalnızca mevcut sayfa oturumunda tutulur; tam sayfa yenilemesinde gösterilen seçim sıfırlanır.
5. **Harici oynatma motoru yoktur:** Script tarayıcının yerel video oynatma hızı özelliğini kullanır.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Hız kontrolü görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube izleme sayfasını yenileyin.
- Geçerli oynatıcıda video öğesinin yüklendiğini kontrol edin.
- YouTube'un oynatıcı çubuğu yapısını değiştirip değiştirmediğini inceleyin.

**Hız değeri değişiyor ancak oynatma değişmiyor**

Tarayıcı veya medya hattı geçerli oynatma durumunda seçilen hızı desteklemiyor olabilir. Daha düşük bir hız deneyin.

**Kontrol birden fazla kez görünüyor**

Kaynak kodu yinelenen başlatma koruması içerir. YouTube oynatıcıyı değiştirme biçimini güncellerse video bağlama mantığının düzenlenmesi gerekebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Oynatıcının hız denetimleriyle bir adım artırıp azalt. Üst sınıra yakın değerler dahil görünen ve uygulanan hızı karşılaştır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. 1.0.1 sürümü, yerel boş video öğeleriyle Firefox 162 üzerinde video değişimi ve sıfırlama dahil altı kontrollü senaryoyu geçti. Yeni canlı site veya userscript yöneticisi kabul testi bu kontrolün kapsamında değildi.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve hız yapılandırmasını açıklar. Her hızda ve her tarayıcıda canlı oynatma testi yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Hız dizisini ve belgeyi eş zamanlı tutun.
- Amaçlanan davranış değişmedikçe 1.0x varsayılanını koruyun.
- Seçilen hızın geçerli video öğesine uygulandığını doğrulayın.
- YouTube arayüzü güncellemelerinden sonra oynatıcı çubuğuna eklemeyi yeniden kontrol edin.
- Tarayıcının 5.0x hızda sorunsuz oynatmayı garanti ettiğini iddia etmeyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Değişen video öğesine yeniden bağlanma, seçili hızın korunması, eski sıfırlama zamanlayıcılarının iptali ve yayın meta verileri. |
| 1.0.0 | 0.5x ile 5.0x arasında on oynatıcı çubuğu hız seçeneği içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. GPL-3.0-only ile lisanslanmıştır. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
