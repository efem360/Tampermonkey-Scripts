<div align="center">

# ✦ efem360 YouTube Kullanıcı Engelleyici

**Kara listedeki kanalların içeriklerini gizleyen, istisnalar için beyaz liste ve ayrı Shorts filtreleme seçeneği sunan userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-User-Blocker.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Kara Liste ve Beyaz Liste](#chapter-implementation-1)
  - [Shorts Filtreleme](#chapter-implementation-2)
  - [Eşleştirme ve Dinamik İçerik](#chapter-implementation-3)
  - [Depolama ve GM API Uyumluluğu](#chapter-implementation-4)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-5)
  - [Kaynak Kod Düzeyinde Teknik Başvuru](#chapter-implementation-6)
- [7. İzinler, veri ve gizlilik](#guide-privacy)
- [8. Uyumluluk ve sınırlamalar](#guide-limits)
  - [Trusted Types ve Uyumluluk](#chapter-limits-1)
  - [Uyumluluk](#chapter-limits-2)
  - [Sınırlamalar](#chapter-limits-3)
- [9. Sorun giderme](#guide-troubleshooting)
- [10. Doğrulama senaryoları](#guide-verification)
- [11. Bakım ve sürüm geçmişi](#guide-maintenance)
- [12. Lisans ve proje bağlantıları](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. Proje hakkında

<a id="chapter-project-1"></a>

### Genel Bakış

YouTube, izleyicinin görmek istemediği kanallardan videolar ve yorumlar gösterebilir. Her öğeyi tek tek gizlemek tutarlı bir kanal düzeyinde filtreleme sağlamaz.

efem360 YouTube Kullanıcı Engelleyici kara liste ve beyaz liste kayıtları tutar; bunları eşleşen video kartlarını ve yorumları gizlemek için kullanır. Ayrıca Shorts için ayrı bir gizleme seçeneği sunar.

Script görünür sayfa içeriğini değiştirir. YouTube hesap düzeyinde kanal engellemesi yapmaz, abonelikleri değiştirmez veya kanalın içerik yüklemesini engellemez.

<a id="chapter-project-2"></a>

### Arşiv Kaynak Kopyası ve Harici Polyfill

Bu dizin, Kullanıcı Engelleyici userscript'inin YouTube ControlPanel kaynak koleksiyonundaki gelen kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür.

Bu kopya `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js` adresinde bulunan harici bir `@require` bağımlılığı tanımlar. Userscript yöneticisi script yüklenirken bu uyumluluk kütüphanesini indirip çalıştırır. Kütüphane bu depoya gömülü değildir ve efem360 dışında sürdürülür. Scripti etkinleştirmeden önce bağımlılığı ve kaynak kodunu inceleyin.

Kaynak ayrıca API kullanılabilir ve varsayılan politika yoksa geçişe izin veren bir Trusted Types varsayılan politikası oluşturur. Bu uyumluluk davranışı sayfanın Trusted Types koruma düzeyini etkileyebilir; kara liste/beyaz liste özellik mantığından ayrı değerlendirilmelidir.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Kanal/kullanıcı kara listesi tutar.
- İstisnalar için beyaz liste tutar.
- Kara listedeki kanallardan gelen video kartlarını gizler.
- Kara listedeki kanalların yazdığı yorumları gizler.
- Shorts için ayrı gizleme seçeneği sunar.
- Liste ve seçenek verilerini userscript yöneticisi depolamasında saklar.
- Dinamik olarak eklenen YouTube içeriklerini gözlemler.
- Desteklenen depolama ve bildirim API'leri için GM uyumluluk sarmalayıcısı kullanır.
- Gömülü oynatıcıları ve canlı sohbet sayfalarını hariç tutar.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*` |
| Hariç tutulan sayfalar | `*://*.youtube.com/embed/*`, `*://*.youtube.com/live_chat*` |
| Başlatma aşaması | `document-end` |
| İstenen izinler | `GM_getValue`, `GM_setValue`, `GM_notification`, `GM.getValue`, `GM.setValue`, `GM.notification` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-User-Blocker.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.

<a id="chapter-installation-1"></a>

### Kurulum ve Yapılandırma

1. Tanımlı GM depolama ve bildirim API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u açın.
5. Kanalları kara veya beyaz listeye eklemek için script menüsünü/arayüzünü kullanın.
6. Shorts filtrelemesini ayrıca yapılandırın.

[Userscript kaynak kodunu aç / kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Test kanalını engel listesine ekle ve içeriğinin bulunduğu sayfaya git.
2. **Beklenen sonuç.** Engellenen içeriği görünür kalması gereken öğelerle karşılaştır.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Kara Liste ve Beyaz Liste

#### Kara Liste

Kara listeye eklenen kanallar veya kullanıcılar engellenecek içerik kaynakları olarak değerlendirilir. İlgili kanal/yazar bilgisi mevcut olduğunda eşleşen videolar ve yorumlar gizlenir.

#### Beyaz Liste

Beyaz liste istisnalar sağlar. Beyaz listeye eklenen bir kanal, kara liste kaydı eşleşse bile görünür kalacak şekilde değerlendirilir.

İki listenin kesin önceliği mevcut kaynak uygulamasına bağlıdır. Yönetim sırasında listeleri ayrı tutun.

<a id="chapter-implementation-2"></a>

### Shorts Filtreleme

Script Shorts için ayrı bir gizleme seçeneği içerir.

Bu seçenek kanal kara listesi eşleştirmesinden bağımsızdır. Kullanıcı Shorts görünürlüğünü kanalın kara listesinde olup olmamasından ayrı yönetebilir.

<a id="chapter-implementation-3"></a>

### Eşleştirme ve Dinamik İçerik

Script YouTube sayfa öğelerinden alınabilen kanal/yazar bilgilerini saklanan liste kayıtlarıyla karşılaştırır.

YouTube içeriği dinamik olarak yükler ve değiştirir. Script kaydırma ve gezinme sırasında filtrelemeyi sürdürebilmek için sayfa değişikliklerini gözlemler ve sonradan eklenen öğeleri işler.

Eşleştirme geçerli renderer'ın sunduğu kanal bilgisine bağlıdır. Kullanılabilir yazar verisi bulunmayan kart veya yorum sınıflandırılamayabilir.

<a id="chapter-implementation-4"></a>

### Depolama ve GM API Uyumluluğu

Userscript, değer depolama ve bildirim için hem eski hem modern GM tarzı API'leri tanımlar.

Kaynak kodu gerektiğinde eski fonksiyonları modern `GM` nesnesine eşleyen dahili bir uyumluluk sarmalayıcısı içerir.

Listeler ve seçenekler userscript yöneticisi depolamasında tutulur. efem360 bulut veritabanında saklanmaz.

<a id="chapter-implementation-5"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Hariç tutulanlar | YouTube gömülü oynatıcıları ve canlı sohbet sayfaları |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-end` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_notification`, `GM.getValue`, `GM.setValue`, `GM.notification` |
| Harici bağımlılık | `@require` ile Greasemonkey GM4 polyfill |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Kullanıcı Engelleyici` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Çalıştırma aşaması | `document-end` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_notification`<br>`GM.getValue`<br>`GM.setValue`<br>`GM.notification` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js` |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `setInterval`, `setTimeout`, `GM storage APIs`, `Trusted Types`

Kaynakta tanımlanan örnek DOM seçicileri: `.byu-add`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `byuver`, `sep`, `timer`, `hidecomments`, `enablepause`, `enableadd`, `hideshorts`, `videoowner`, `savedblocks`, `savedwhites`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Yüklenen harici bağımlılıklar: `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js`.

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
| Yüklenen bağımlılık, `@require` | `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js` |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### Gizlilik ve Veri İşleme

- Kara ve beyaz liste kayıtları userscript yöneticisi üzerinden saklanır.
- Script projeye ait liste senkronizasyon servisi tanımlamaz.
- Kanal listelerini efem360 sunucusuna göndermez.
- Harici kanal sorgulama API'si tanımlamaz.
- Filtreleme YouTube'un görüntülediği bilgiler üzerinden yerel olarak yapılır.

Listeler kişisel içerik tercihlerini açığa çıkarabilir. Özellikle paylaşılan tarayıcı profillerinde userscript yöneticisi profilini koruyun.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Trusted Types ve Uyumluluk

Kaynak, yukarıda belirtilen koşullarda geçişe izin veren Trusted Types varsayılan politikası oluşturur. Sıkı Trusted Types korumasına dayanan ortamlarda bu davranış ayrıca incelenmelidir.

<a id="chapter-limits-2"></a>

### Uyumluluk

Script `www.youtube.com` alan adını hedefler ve gömülü oynatıcı ile canlı sohbet sayfalarını hariç tutar.

YouTube'un mevcut video kartı, yorum yazarı ve Shorts renderer yapılarına bağlıdır. DOM seçicilerindeki veya yazar meta verilerindeki değişiklikler filtrelemeyi etkileyebilir.

<a id="chapter-limits-3"></a>

### Sınırlamalar

1. **Kanal verisi gereklidir:** Eşleştirme kullanılabilir kanal veya yazar bilgisine bağlıdır.
2. **DOM bağımlılığı:** YouTube video kartı, yorum veya Shorts yapılarını değiştirebilir.
3. **Yalnızca görsel filtreleme:** Öğeyi gizlemek hesap düzeyinde kanal engellemesi değildir.
4. **Beyaz liste önceliği:** İstisnaların işlenmesi mevcut kaynak eşleştirme sırasına bağlıdır.
5. **Shorts ayrıdır:** Shorts filtreleme kanal kara listesinden ayrı bir seçenektir.
6. **Sunucu senkronizasyonu yoktur:** Mevcut uygulama listeleri userscript yöneticisinde saklar.
7. **Hariç tutulan bağlamlar:** Gömülü oynatıcı ve canlı sohbet sayfaları hedeflenmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Kara listedeki kanal görünmeye devam ediyor**

- Kanalın kara listede olduğunu doğrulayın.
- Sayfanın kanal kimliği veya tanınabilir yazar bilgisi sunduğunu kontrol edin.
- Listeyi değiştirdikten sonra YouTube'u yenileyin.

**Beyaz listedeki kanal gizleniyor**

Beyaz liste kaydının geçerli sayfanın kullandığı kanal kimliğiyle eşleştiğini kontrol edin. Aynı kanal iki listede de bulunuyorsa kaynak kodundaki liste önceliğini inceleyin.

**Yorumlar filtrelenmiyor**

Yorum renderer'ı yazar bilgisini video kartlarından farklı sunuyor olabilir. YouTube işaretleme değişiklikleri seçici güncellemesi gerektirebilir.

**Shorts görünmeye devam ediyor**

Ayrı Shorts seçeneğini kontrol edin. Bir kanalı kara listeye eklemek ile Shorts filtrelemesini etkinleştirmek farklı kontrollerdir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Test kanalını engel listesine ekle ve içeriğinin bulunduğu sayfaya git. Engellenen içeriği görünür kalması gereken öğelerle karşılaştır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen davranışı açıklar. Her YouTube renderer'ında, kanal kimliği biçiminde veya userscript yöneticisinde canlı doğrulama yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Kara ve beyaz liste veri yapılarını ayrı tutun.
- Amaçlanan istisna önceliğini koruyun.
- Video kartı, yorum ve Shorts filtrelemesini ayrı test edin.
- Eski/modern GM API uyumluluk sarmalayıcısını desteklenen yöneticilerle uyumlu tutun.
- Gömülü sayfa ve canlı sohbet hariç tutmalarını yeniden kontrol edin.
- Liste eşleştirmesi, depolama veya filtreleme davranışı değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş kara liste, beyaz liste, yorum/video filtreleme ve ayrı Shorts seçeneği. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-User-Blocker.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-User-Blocker.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
