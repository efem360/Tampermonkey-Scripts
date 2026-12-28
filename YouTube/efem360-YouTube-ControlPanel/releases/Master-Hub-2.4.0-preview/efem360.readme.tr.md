<div align="center">

# ✦ efem360 YouTube Kontrol Merkezi · Master Hub 2.4.0-preview

**Entegre YouTube yardımcı özelliklerini tek panel üzerinden yöneten; modül durumlarını saklayan, dinamik sayfa değişikliklerini işleyen ve Return YouTube Dislike entegrasyonu içeren bağımsız userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 2.4.0.1](https://img.shields.io/badge/Version-2.4.0.1-2563EB?style=for-the-badge)](./Master-Hub-2.4.0-preview.user.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Önizleme](https://img.shields.io/badge/Status-%C3%96nizleme-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Merkezi Panel](#chapter-implementation-1)
  - [Modül Durumu ve Depolama](#chapter-implementation-2)
  - [Dinamik Sayfa ve Gezinme Yönetimi](#chapter-implementation-3)
  - [Return YouTube Dislike Entegrasyonu](#chapter-implementation-4)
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

YouTube yardımcı scriptleri çoğu zaman ayrı kurulum, yapılandırma ve bakım gerektirir. Master Hub 2.4.0-preview, entegre yardımcı modülleri tek bir merkezi panel altında toplar.

Panel, kullanıcının mevcut modülleri açıp kapatmasına ve modül yapılandırma sunuyorsa ilgili ayarları düzenlemesine olanak tanır. Script YouTube'un dinamik arayüzünü ve tek sayfa gezinmesini gözlemleyerek sayfa içeriği değiştiğinde özelliklerin çalışmasını sürdürmeyi amaçlar.

Bu bağımsız 2.4.0-preview sürümüdür. Eski bir sürümdür ve aynı sayfa arayüzünü veya depolama anahtarlarını kullanan başka bir Master Hub sürümüyle birlikte çalıştırılmamalıdır.

<a id="chapter-project-2"></a>

### Sürüm durumu ve sürüme özgü notlar

**Durum: development preview.**

Bu, 2.3.3 tabanlı ayrı bir geliştirme önizlemesidir; kararlı sürüm değildir. Kararlı userscript 2.3.3 olarak kalır. Modül durumu ve sayfa kontrolleri çakışabileceğinden iki sürümü birlikte kurmayın.

Mevcut modül kimliklerini ve saklanan ayar anahtarlarını korurken duyarlı modül ızgarası, modül araması, yalnızca etkin modüller filtresi, etkin/toplam sayacı ve modül bilgi/ayar kontrolleri ekler. JavaScript sözdizimi ve Chromium test sayfası kontrolleri geçti. Canlı YouTube testi bekliyor. Temizleme, asenkron hata sınırları, Trusted Types, alan adı davranışı inceleme bekliyor.

Bu dosya belirli bir sürümün anlık görüntüsüdür. Başka bir Master Hub sürümünün yerine geçen dosya olarak değerlendirilmemelidir.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Entegre YouTube yardımcı modülleri için merkezi panel.
- Modül bazında aç/kapat durumu.
- Uygulandığı modüllerde modüle özel ayarlar.
- Userscript yöneticisi depolaması üzerinden kalıcı modül durumu.
- Dinamik DOM gözlemi.
- YouTube tek sayfa gezinmesi yönetimi.
- Beğenmeme bilgileri için Return YouTube Dislike entegrasyonu.
- Userscript menüsü ve bildirim entegrasyonu.
- Sayfa düzeyinde stil enjeksiyonu.

Kesin modül listesi ve ayarlar 2.4.0-preview kaynak dosyasında tanımlıdır.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*`, `https://music.youtube.com/*`, `https://studio.youtube.com/*` |
| Hariç tutulan sayfalar | `*://*.youtube.com/embed/*`, `*://*.youtube.com/live_chat*` |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM_addValueChangeListener`, `GM_info`, `unsafeWindow`, `GM.xmlHttpRequest` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu bağlantı önizleme sürümünü açar. Kararlı sürümle aynı anda etkinleştirmeden ayrı bir test profilinde dene.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `2.4.0.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./Master-Hub-2.4.0-preview.user.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.

<a id="chapter-installation-1"></a>

### Kurulum

1. Tanımlı GM API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u yenileyin.
5. Master Hub panelini açıp kullanılabilir modülleri yapılandırın.

[Userscript kaynak kodunu aç / kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js)


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Önizlemeyi geniş ve dar ekranda aç, bir modül ara ve yalnızca etkin modüller filtresini seç.
2. **Beklenen sonuç.** Kontrollerin kullanılabilir kaldığını ve filtrenin modül durumunu izlediğini kontrol et.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Merkezi Panel

Panel, entegre modüllerin yönetimi için ana giriş noktasıdır.

Bir modül, o modül için ayrı bir userscript kurmadan etkinleştirilebilir veya devre dışı bırakılabilir. Modül ek ayarlar sunuyorsa bunlar panel üzerinden yönetilir.

Panelin görünümü ve modül kullanılabilirliği geçerli kaynak yapılandırmasına ve YouTube sayfa bağlamına bağlıdır.

Katıl’a Özel Videoları Gizle modülü Türkçe üyelik rozetlerini tanır. Modül kapatıldığında gözlemciler kaldırılır ve kartlar sayfa yenilemesi olmadan tekrar görünür.

<a id="chapter-implementation-2"></a>

### Modül Durumu ve Depolama

Kaynak kodu modül durumlarını ve tercihleri saklamak için userscript yöneticisi depolamasını kullanır.

Tanımlı depolama API'leri:

- Kaydedilmiş değerleri okumak için `GM_getValue`.
- Değerleri saklamak için `GM_setValue`.

Bu depolama userscript yöneticisi profiliyle ilişkilidir. efem360 bulut hesabı veya cihazlar arası eşitleme hizmeti değildir.

<a id="chapter-implementation-3"></a>

### Dinamik Sayfa ve Gezinme Yönetimi

YouTube tek sayfa uygulamasıdır. Videolar ve sayfa bölümleri arasında tam belge yenilemesi olmadan gezinilebilir.

Master Hub 2.4.0-preview ilgili DOM değişikliklerini gözlemler ve entegre modüllerin geçerli sayfayı yeniden değerlendirmesi ve kontrollerini koruması için gezinmeyi yönetir.

Başka bir Master Hub sürümü veya aynı arayüzü değiştiren başka bir script etkinse yinelenen çalıştırma ve eski sayfa öğeleri sorun oluşturabilir.

<a id="chapter-implementation-4"></a>

### Return YouTube Dislike Entegrasyonu

Kaynak kodu şu bağlantıyı tanımlar:

- `returnyoutubedislikeapi.com`

Bu servis bağımsız beğenmeme bilgisi sağlar. Dönen değerler resmî YouTube beğenmeme sayıları değildir.

Script sayfa işlemleri için YouTube bağlantısı da tanımlar. Kurulumdan önce kaynak kodundaki güncel istek yollarını ve izinleri inceleyin.

<a id="chapter-implementation-5"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü/mobil, YouTube Music ve YouTube Studio |
| Hariç tutulanlar | Gömülü oynatıcılar ve canlı sohbet sayfaları |
| Sürüm | `2.4.0.1` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM_addValueChangeListener`, `GM_info`, `unsafeWindow`, `GM.xmlHttpRequest` |
| Bağlanılan alanlar | `returnyoutubedislikeapi.com`, `youtube.com`, `gist.github.com`, `gist.githubusercontent.com` |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | MIT |

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `YouTube Kontrol Merkezi • Master Hub` |
| Sürüm | `2.4.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*` |
| Hariç tutulan adresler | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_addStyle`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_xmlhttpRequest`<br>`GM_addValueChangeListener`<br>`GM_info`<br>`unsafeWindow`<br>`GM.xmlHttpRequest` |
| Harici bağlantı izinleri | `returnyoutubedislikeapi.com`<br>`youtube.com`<br>`gist.github.com`<br>`gist.githubusercontent.com` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `XMLHttpRequest`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `GM storage APIs`, `local/session storage`, `IndexedDB`, `cookies`, `unsafeWindow`, `Trusted Types`

Kaynakta tanımlanan örnek DOM seçicileri: `#autoLikerMarker`, `.ytp-progress-bar`, `video`, `#al-percent`, `#al-percent-val`, `#al-save`, `#al-debug`, `#al-reset`

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `autoLiker_percent`, `autoLiker_debug`, `autoLiker_liked`, `blacklist_pro_data`, `savedwhites_pro`, `timer_pro`, `hidecomments_pro`, `enablepause_pro`, `hideshorts_pro`, `showbuttons_pro`, `shorts_gecikme`, `yt_subs_only_mode`, `yt_subs_db_v3`, `yt_subs_list`, `yt_auto_sync`, `yt_sync_return_url`, `slopout_`

Kurulumda verilen ağ izinleri yukarıdaki tabloda listelenir.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

#### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlangıç ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa ayarların yeniden yüklemeden sonra korunduğunu doğrulayın.
4. Harici izin veya bağımlılık varsa erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde scriptin çalışmadığını doğrulayın.
6. Site güncellemelerinde meta verileri ve seçicileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.


---

<a id="guide-privacy"></a>

## 🔐 7. İzinler, veri ve gizlilik

| Başlık bildirimi | Değer |
|---|---|
| Harici bağlantı izni, `@connect` | `returnyoutubedislikeapi.com`, `youtube.com`, `gist.github.com`, `gist.githubusercontent.com` |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### Trusted Types Notu

Kaynak kodu, tarayıcı Trusted Types desteği sunduğunda ve varsayılan politika bulunmadığında geçişe izin veren bir varsayılan Trusted Types politikası oluşturur.

Bu, kaynağın uyumluluk davranışıdır; her modülün zorunlu bir parçası değildir. Geçişe izin veren bir politika sayfanın Trusted Types koruma düzeyini etkileyebilir. Sıkı Trusted Types korumasına dayanan ortamlarda scripti etkinleştirmeden önce bu kodu inceleyin.

<a id="chapter-privacy-2"></a>

### Gizlilik ve Harici İletişim

- Modül durumları ve tercihler userscript yöneticisi üzerinden saklanır.
- Script beğenmeme verisi özelliği için Return YouTube Dislike servisiyle iletişim kurar.
- Kaynak kodu sayfa işlemleri için YouTube bağlantısı tanımlar.
- efem360 bulut hesabı veya uzak ayar veritabanı tanımlamaz.
- Harici beğenmeme servisi YouTube ve efem360'dan bağımsızdır.
- 2.3.x kaynak kodu modül/kaynak senkronizasyonu ve güncelleme işlemleri için GitHub Gist alanlarını da tanımlar. Bunlar efem360 deposunda barındırılmayan harici kaynaklardır.

Scripti etkinleştirmeden önce mevcut kaynak kodunu ve bağlanılan alanları inceleyin. Bütün veri işlemlerinin yerel gerçekleştiğini varsaymayın.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script YouTube masaüstü ve mobil web sayfalarını hedefler. Gömülü oynatıcı ve canlı sohbet rotaları hariç tutulur.

YouTube'un mevcut DOM yapısına, oynatıcı kontrollerine, gezinme yaşam döngüsüne ve Return YouTube Dislike kullanılabilirliğine bağlıdır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Eski sürüm:** 2.4.0-preview, Master Hub'ın en yeni nesli değildir.
2. **Sürüm çakışmaları:** Başka bir Master Hub sürümüyle birlikte çalıştırılması yinelenen panel, olay dinleyicisi veya ortak depolama çakışmalarına neden olabilir.
3. **DOM bağımlılığı:** YouTube arayüz değişiklikleri tek tek modülleri etkileyebilir.
4. **Harici servis:** Beğenmeme bilgisi Return YouTube Dislike servisinin kullanılabilirliğine ve verisine bağlıdır.
5. **Tahmini beğenmeme:** Dönen değerler resmî YouTube sayıları değildir.
6. **Trusted Types:** Geçiş politikası sıkı güvenlik ortamlarında incelenmelidir.
7. **Modül kapsamı:** Yalnızca bu 2.4.0-preview kaynak dosyasında bulunan modüller kullanılabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Panel görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Tarayıcı konsolunda başlatma hatalarını kontrol edin.
- Başka bir Master Hub sürümünün etkin olmadığından emin olun.

**Bir modül çalışmıyor**

- Panelde modülün etkin olduğunu doğrulayın.
- Geçerli sayfanın modülün ihtiyaç duyduğu öğeleri sunduğunu kontrol edin.
- YouTube arayüz değişikliklerinden sonra konsol hatalarını inceleyin.

**Beğenmeme verisi gelmiyor**

- Return YouTube Dislike servisinde geçerli video için veri bulunup bulunmadığını kontrol edin.
- Tanımlı API alanına ait ağ hatalarını inceleyin.
- Serviste her video için tahmin bulunmayabileceğini unutmayın.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Önizlemeyi geniş ve dar ekranda aç, bir modül ara ve yalnızca etkin modüller filtresini seç. Kontrollerin kullanılabilir kaldığını ve filtrenin modül durumunu izlediğini kontrol et. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge 2.4.0-preview kaynak meta verilerini ve belgelenen mimariyi açıklar. Her modülün, YouTube sayfa türünün veya Return YouTube Dislike yanıtının canlı test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Bu sürümü güncellerken:

- Modül durum anahtarlarını tutarlı tutun.
- Aynı sayfada birden fazla Master Hub nesli çalıştırmayın.
- Dinamik gezinme ve gözlemci davranışını yeniden kontrol edin.
- Harici alan izinlerini gerekli servislerle sınırlı tutun.
- 2.4.0-preview derlemesine eklenen veya çıkarılan modülleri belgeleyin.
- Trusted Types davranışını modül mantığından ayrı inceleyin.
- Modül ayarları veya entegrasyonlar değiştiğinde bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.4.0-preview | Mevcut modül kimliklerini ve saklanan ayar anahtarlarını korurken duyarlı modül ızgarası, modül araması, yalnızca etkin modüller filtresi, etkin/toplam sayacı ve modül bilgi/ayar kontrolleri ekler. JavaScript sözdizimi ve Chromium test sayfası kontrolleri geçti. Canlı YouTube testi bekliyor. Temizleme, asenkron hata sınırları, Trusted Types, alan adı davranışı inceleme bekliyor. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./Master-Hub-2.4.0-preview.user.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından userscript meta verilerinde belirtilen GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./Master-Hub-2.4.0-preview.user.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
