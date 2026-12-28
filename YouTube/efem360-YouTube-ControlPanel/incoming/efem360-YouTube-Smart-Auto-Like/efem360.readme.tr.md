<div align="center">

# ✦ efem360 YouTube Akıllı Otomatik Beğeni

**Geçerli video, kullanıcının belirlediği izleme yüzdesine ulaştığında YouTube üzerinde gerçek Beğen işlemi gönderebilen userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Smart-Auto-Like.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Eşik Davranışı](#chapter-implementation-1)
  - [Önemli: Gerçek Beğen İşlemi Yapar](#chapter-implementation-2)
  - [İstatistikler ve Saklanan Ayarlar](#chapter-implementation-3)
  - [Çalışma Şekli](#chapter-implementation-4)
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

Bir videonun belirli bir bölümünü izledikten sonra beğenmek normalde oynatmayı takip etmeyi ve Beğen düğmesine manuel tıklamayı gerektirir.

efem360 YouTube Akıllı Otomatik Beğeni, geçerli izleme sayfasını takip eder ve izlenen yüzde yapılandırılmış eşiğe ulaştığında YouTube'un Beğen kontrolüne tıklamayı dener.

Bu işlem kullanıcının YouTube hesap durumunu değiştirir. Yalnızca görsel bir gösterge değildir. Eşik değerini gözden geçirin ve otomatik beğeni istemiyorsanız scripti devre dışı bırakın.

<a id="chapter-project-2"></a>

### Arşiv Kaynak Kopyası

Bu dizin, Smart Auto Like userscript'inin YouTube ControlPanel kaynak koleksiyonundaki ayrı gelen kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür. Bu kopya kaynak karşılaştırması ve ControlPanel entegrasyon çalışmaları için saklanır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Geçerli YouTube izleme sayfasını takip eder.
- Video oynatma zamanı ve süresinden izlenen yüzdeyi hesaplar.
- Yapılandırılabilir eşik kullanır.
- Mevcut kaynakta varsayılan izleme eşiği %50'dir.
- Hedef yüzdeyi oynatıcı çubuğunda gösterir.
- Otomatik Beğen istatistiklerini takip eder.
- Eşik, hata ayıklama tercihi ve istatistikleri userscript yöneticisi üzerinden saklar.
- Yapılandırma için Tampermonkey menü komutları sunar.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/watch?v=*`, `https://m.youtube.com/watch?v=*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-end` |
| İstenen izinler | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Smart-Auto-Like.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Beğenmek istediğin bir test videosunda ayarlanan eşiğin öncesini ve sonrasını karşılaştır.
2. **Beklenen sonuç.** İşaret hedefi gösterir. Eşiğe ulaşmak hesabından gerçek bir beğeni gönderebilir.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Eşik Davranışı

Mevcut varsayılan eşik %50'dir.

Geçerli videonun izlenme yüzdesi yapılandırılan değere ulaştığında script YouTube Beğen kontrolünü etkinleştirmeyi dener.

Daha düşük eşik Beğen işleminin daha erken denenmesine, daha yüksek eşik ise videonun daha büyük bir bölümünün izlenmesinin beklenmesine neden olur.

<a id="chapter-implementation-2"></a>

### Önemli: Gerçek Beğen İşlemi Yapar

Eşik değerine ulaşıldığında script YouTube'un gerçek Beğen kontrolüyle etkileşime girer.

Bunun sonucunda:

- Video hesabın beğenilen videolarına eklenebilir.
- İşlem oturum açılmış YouTube hesabıyla ilişkilendirilir.
- Script her video için ayrı onay istemeden hesap durumunu değiştirebilir.
- Userscript'i devre dışı bırakmak gelecekteki otomatik işlemleri durdurur; daha önce gönderilmiş Beğen işlemlerini geri almaz.

Otomatik beğeni istenmiyorsa scripti devre dışı bırakın veya işlemin çalışmayacağı bir eşik/yapılandırma belirleyin.

<a id="chapter-implementation-3"></a>

### İstatistikler ve Saklanan Ayarlar

Kaynak kodu şu değerleri userscript yöneticisi depolaması üzerinden kullanır:

- `likePercentage`: yapılandırılmış izleme eşiği.
- `debugMode`: tanılama kayıtları tercihi.
- `likedCount`: otomatik Beğen sayacı.

Saklanan istatistik, script tarafından tutulan bir sayaçtır. YouTube'un resmi hesap raporu değildir ve script dışında kaldırılan veya değiştirilen Beğen işlemlerini yansıtmayabilir.

<a id="chapter-implementation-4"></a>

### Çalışma Şekli

1. Userscript standart YouTube izleme URL'sinde çalışır.
2. Yapılandırılmış eşiği ve saklanan istatistikleri okur.
3. Geçerli video ve oynatıcıyı belirler.
4. Oynatma ilerlemesini izler.
5. İzlenen yüzdeyi hesaplar.
6. Eşik aşıldığında ve geçerli çalışma sırasında video daha önce işlenmemişse Beğen kontrolüne tıklamayı dener.
7. Yerel istatistiği ve oynatıcı çubuğundaki hedef göstergesini günceller.

Kesin etkileşim YouTube'un mevcut oynatıcı ve Beğen düğmesi DOM yapısına bağlıdır.

<a id="chapter-implementation-5"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | Video kimliği içeren YouTube masaüstü ve mobil izleme URL'leri |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-end` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |
| Harici API | Yok |
| Kalıcı depolama | Userscript yöneticisi depolaması |

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Akıllı Otomatik Beğeni` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/watch?v=*`<br>`https://m.youtube.com/watch?v=*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-end` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Kaynakta tanımlanan örnek DOM seçicileri: `video`, `button`, `#autoLikerMarker`, `.ytp-progress-bar`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `likePercentage`, `debugMode`, `likedCount`, `totalWatchTime`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

#### Manuel Doğrulama ve Bakım

1. Scripti eşleşen bir sayfada etkinleştirip başlangıç davranışını kontrol edin.
2. Ana özelliği hedef sayfa öğesi üzerinde doğrulayın.
3. DOM gözlemi varsa dinamik içerik ve SPA gezinmesi sonrasında yeniden çalışmayı kontrol edin.
4. Depolama varsa ayarların sayfa yenilemesinden sonra korunmasını doğrulayın.
5. Harici bağlantı veya bağımlılık varsa erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmadığını doğrulayın.
7. Site güncellemelerinde meta verileri ve seçicileri yeniden inceleyin.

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

- Script harici analiz uç noktası tanımlamaz.
- İzleme yüzdesi verisini efem360 sunucusuna göndermez.
- Eşik, hata ayıklama tercihi ve Beğen istatistiklerini userscript yöneticisi üzerinden saklar.
- YouTube'un kendi Beğen kontrolüyle etkileşime girer.
- Sonuçta oluşan Beğen işlemini YouTube oturum açılmış hesap altında işler.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler video kimliği içeren standart masaüstü ve mobil YouTube izleme URL'lerini hedefler.

Script YouTube'un mevcut oynatıcı zaman bilgisine ve Beğen düğmesi yapısına bağlıdır. Oynatıcı, gezinme yaşam döngüsü veya düğme etiketlerindeki değişiklikler davranışı etkileyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Hesap işlemi:** Script gerçek Beğen işlemi yapar.
2. **Eşik doğruluğu:** Oynatma yüzdesi video öğesinin bildirdiği zaman ve süreye dayanır.
3. **Oynatıcı bağımlılığı:** YouTube oynatıcı değişiklikleri ilerleme takibini etkileyebilir.
4. **Düğme bağımlılığı:** Beğen kontrolü tanımlanabilir ve etkileşime açık olmalıdır.
5. **Otomatik geri alma yoktur:** Scripti kapatmak daha önce gönderilen Beğen işlemlerini kaldırmaz.
6. **Yerel istatistik:** Sayaç userscript yöneticisinde saklanır ve YouTube'un resmi metriği değildir.
7. **Harici API yoktur:** Mevcut uygulama üçüncü taraf Beğen servisine dayanmaz.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Video beklenen yüzdeye ulaştığında beğenilmiyor**

- Yapılandırılmış eşiği kontrol edin.
- Videonun desteklenen izleme URL'sinde olduğunu doğrulayın.
- Beğen kontrolünün bulunduğunu kontrol edin.
- YouTube'un oynatıcı zaman bilgisini veya düğme yapısını değiştirip değiştirmediğini inceleyin.

**Videolar çok erken beğeniliyor**

Eşiği yükseltin veya scripti devre dışı bırakın. Varsayılan değer %50'dir.

**İstatistikler YouTube ile uyuşmuyor**

Script sayacı kendi otomatik işlemlerini kaydeder. Script dışında yapılan hesap işlemlerini veya videonun Beğen durumunda sonradan gerçekleşen değişiklikleri yansıtmayabilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Beğenmek istediğin bir test videosunda ayarlanan eşiğin öncesini ve sonrasını karşılaştır. İşaret hedefi gösterir. Eşiğe ulaşmak hesabından gerçek bir beğeni gönderebilir. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen davranışı açıklar. Her YouTube oynatıcı durumu veya hesap yapılandırmasında canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Gerçek hesap işlemi yaptığını arayüzde ve belgelerde açıkça belirtin.
- Güvenli varsayılan eşiği koruyun ve yapılandırmayı bulunabilir tutun.
- Tek sayfa gezinmesinde aynı videonun tekrar tekrar beğenilmesini önleyin.
- Oynatıcı değişikliklerinden sonra izleme yüzdesi hesaplamasını yeniden kontrol edin.
- Saklanan istatistik açıklamasını doğru tutun.
- Eşik davranışı veya menü komutları değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Yapılandırılabilir izleme eşiği, oynatıcı çubuğu göstergesi, otomatik Beğen işlemi ve yerel istatistikleri içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Smart-Auto-Like.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Smart-Auto-Like.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
