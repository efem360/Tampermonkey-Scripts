<div align="center">

# ✦ efem360 YouTube Sekmeli Görünüm

**YouTube izleme sayfasındaki açıklama, yorum ve öneri alanlarını sağ taraftaki seçilebilir sekmeli panelde yeniden düzenleyen bağımsız userscript.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Tabbed-Watch-Layout.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)
[![Kaynak kopyası](https://img.shields.io/badge/Status-Kaynak%20kopyas%C4%B1-B45309?style=for-the-badge)](#guide-project)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Sekme İçerikleri](#chapter-implementation-1)
  - [Seçili Sekmenin Saklanması](#chapter-implementation-2)
  - [Durum Penceresi ve Menü Entegrasyonu](#chapter-implementation-3)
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

Standart YouTube izleme sayfası videoyu, açıklamayı, yorumları ve önerileri uzun bir sayfa düzeninde gösterir. Bu alanları aynı anda görüntülemek video çevresindeki kullanılabilir alanı azaltabilir ve tekrar tekrar kaydırmayı gerektirebilir.

efem360 YouTube Sekmeli Görünüm, açıklama, yorum ve önerileri ayrı sekmelere sahip sağ panelde toplar. İzleyici geçerli videodan ayrılmadan bu bölümler arasında geçiş yapabilir.

Bu bağımsız bir sürümdür. Uzak düzen kütüphanesi veya ayrı bir uygulama gerektirmez.

<a id="chapter-project-2"></a>

### Arşiv Kaynak Kopyası

Bu dizin, Tabbed Watch Layout userscript'inin YouTube ControlPanel kaynak koleksiyonundaki ayrı gelen kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür. Bu kopya kaynak karşılaştırması ve ControlPanel entegrasyon çalışmaları için saklanır.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen YouTube sayfalarında sağ tarafta sekmeli panel oluşturur.
- Açıklama, Yorumlar ve Öneriler sekmeleri sunar.
- Yinelenen içerik getirmek yerine YouTube'un mevcut sayfa bileşenlerini kullanır.
- Son seçilen sekmeyi hatırlar.
- Kullanılabiliyorsa etkin sekme değerini userscript yöneticisi depolamasında saklar.
- Yönetici depolama API'si kullanılamıyorsa localStorage yedek yöntemini kullanır.
- Durum penceresi sunar.
- Saklanan değer ve durum yönetimi için menü komutları içerir.
- Seçili masaüstü, mobil ve gömülü YouTube bağlamlarını destekler.
- Sayfa bağlamında ve erken başlatmayla çalışır.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.youtube.com/*`, `https://www.youtube.com/embed/*`, `https://www.youtube-nocookie.com/embed/*`, `https://m.youtube.com/*` |
| Hariç tutulan sayfalar | `https://www.youtube.com/live_chat*`, `https://www.youtube.com/live_chat_replay*`, `https://www.youtube.com/persist_identity*`, `/^https?://\S+\.(txt|png|jpg|jpeg|gif|xml|svg|manifest|log|ini)[^\/]*$/` |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `GM_registerMenuCommand`, `GM_unregisterMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_listValues`, `GM_addValueChangeListener` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

Bu klasör, bağımsız bir kaynak kopyası içerir. Bir Master Hub sürümüyle birlikte denersen çakışan modülü kapat.

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-YouTube-Tabbed-Watch-Layout.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Açıklaması ve yorumları olan bir video aç ve sekmeler arasında geçiş yap.
2. **Beklenen sonuç.** Seçilen içerik gösterilir ve oynatıcıya erişim sürer.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Sekme İçerikleri

#### Açıklama

Geçerli videonun mevcut açıklama alanını sekme panelinde gösterir.

#### Yorumlar

Geçerli videonun mevcut yorum alanını sekme panelinde gösterir. Yorumların yüklenmesi ve kullanılabilirliği YouTube tarafından yönetilmeye devam eder.

#### Öneriler

Geçerli videoyla ilişkili içerikleri/önerileri sekme panelinde gösterir.

Script mevcut sayfa öğelerini yeniden düzenler; bağımsız öneri veya yorum servisi oluşturmaz.

<a id="chapter-implementation-2"></a>

### Seçili Sekmenin Saklanması

Script etkin sekmeyi userscript yöneticisinin depolama API'si üzerinden saklar. API kullanılamıyorsa localStorage yedek olarak kullanılır.

Kullanıcı başka bir video sayfasına geçtiğinde önceden seçilmiş sekme saklanan değerden geri yüklenebilir.

Userscript yöneticisinin saklanan değerlerini veya ilgili localStorage verisini temizlemek seçili sekmeyi sıfırlayabilir.

<a id="chapter-implementation-3"></a>

### Durum Penceresi ve Menü Entegrasyonu

Userscript durum penceresi içerir ve userscript yöneticisi üzerinden menü komutları kaydeder.

Saklanan değerleri okuma, yazma, silme ve listeleme; ayrıca depolama değişikliklerini gözlemleme işlevleri tanımlanmıştır. Bu API'ler durum ve yönetim arayüzünü destekler.

<a id="chapter-implementation-4"></a>

### Çalışma Şekli

1. Userscript sayfa bağlamında `document-start` zamanında başlar.
2. YouTube izleme sayfası bileşenlerinin kullanılabilir olmasını bekler.
3. Açıklama, yorum ve öneri kapsayıcılarını bulur.
4. Sağ tarafta sekmeli arayüz oluşturur.
5. Mevcut sayfa bileşenlerini ilgili sekme alanlarına yerleştirir.
6. Önceden seçilmiş sekmeyi okur ve geri yükler.
7. Kullanıcı başka bir sekme seçtiğinde görünür paneli günceller ve yeni seçimi saklar.

Script mevcut sayfa bileşenlerini taşıdığı veya yeniden düzenlediği için sonuç YouTube'un geçerli DOM yapısına bağlıdır.

<a id="chapter-implementation-5"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü, mobil ve seçili embed alan adları |
| Hariç tutulanlar | Canlı sohbet, canlı sohbet tekrarı, kimlik kalıcılığı ve seçili statik kaynaklar |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_registerMenuCommand`, `GM_unregisterMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_listValues`, `GM_addValueChangeListener` |
| Enjeksiyon bağlamı | Sayfa |
| Çerçeve davranışı | Meta verilerde tüm çerçeveler etkin |
| Harici API | Tanımlanmamıştır |
| Kalıcı depolama | localStorage yedekli userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Sekmeli Görünüm (Bağımsız)` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://www.youtube.com/embed/*`<br>`https://www.youtube-nocookie.com/embed/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | `https://www.youtube.com/live_chat*`<br>`https://www.youtube.com/live_chat_replay*`<br>`https://www.youtube.com/persist_identity*`<br>`/^https?://\S+\.(txt&#124;png&#124;jpg&#124;jpeg&#124;gif&#124;xml&#124;svg&#124;manifest&#124;log&#124;ini)[^\/]*$/` |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_registerMenuCommand`<br>`GM_unregisterMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_deleteValue`<br>`GM_listValues`<br>`GM_addValueChangeListener` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | `page` |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js` |

#### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `requestAnimationFrame`, `setTimeout`, `GM storage APIs`, `local/session storage`, `Trusted Types`

Kaynakta tanımlanan örnek DOM seçicileri: `.tyt-tab-btn`, `.tyt-panel`, `ytd-watch-flexy`, `#secondary-inner`, `#secondary`, `#tyt-panel-info`, `#tyt-panel-comments`, `#tyt-panel-related`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

#### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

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

- Script projeye ait kullanıcı hesabı sistemi tanımlamaz.
- Yorum veya açıklamaları harici sunucuya göndermez.
- Uzak düzen API'si tanımlamaz.
- Seçili sekmeyi userscript yöneticisi veya localStorage üzerinden yerel olarak saklar.
- YouTube tarafından zaten görüntülenen içeriği yeniden düzenler.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler YouTube masaüstü, mobil ve seçili gömülü oynatıcı alanlarını içerir. Canlı sohbet sayfaları, canlı sohbet tekrarı ve kimlik kalıcılık rotaları hariç tutulur.

Script mevcut YouTube açıklama, yorum ve öneri kapsayıcılarına bağlıdır. YouTube bunların yapısını veya yüklenme yaşam döngüsünü değiştirebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **DOM bağımlılığı:** YouTube sekme paneline taşınan kapsayıcıları değiştirebilir.
2. **İçerik yükleme:** Yorum ve önerilerin yüklenmesi YouTube'un kendi davranışına bağlıdır.
3. **Gömülü bağlamlar:** Çerçeve desteği gerçek gömülü sayfa yapısına bağlıdır.
4. **Depolama yedeği:** Seçili sekme yalnızca ilgili depolama verisi kullanılabilir kaldığı sürece geri yüklenir.
5. **Düzen çakışmaları:** Aynı sayfa bileşenlerini taşıyan başka scriptler veya stiller çakışabilir.
6. **Harici kaynak yoktur:** Bağımsız sürüm uzak düzen kütüphanesi indirmez.
7. **Duyarlı düzen farklılığı:** Sekme panelinin konumu ekran boyutuna ve YouTube düzen değişikliklerine göre farklılaşabilir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Sekme paneli görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- Beklenen açıklama, yorum ve öneri kapsayıcılarının bulunduğunu kontrol edin.
- Konsoldaki başlatma hatalarını inceleyin.

**Bir sekme boş**

İlgili YouTube bileşeni henüz yüklenmemiş veya geçerli video/hesap için kullanılamıyor olabilir.

**Seçili sekme hatırlanmıyor**

Userscript yöneticisi depolama izinlerini ve localStorage kullanılabilirliğini kontrol edin. Saklanan verinin temizlenmesi seçimi sıfırlar.

**Başka userscript etkinleştirildikten sonra sayfa düzeni bozuluyor**

Açıklama, yorum veya öneri kapsayıcılarını taşıyan scriptleri devre dışı bırakıp yeniden deneyin. Birden fazla düzen scripti aynı öğeleri hedefleyebilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Açıklaması ve yorumları olan bir video aç ve sekmeler arasında geçiş yap. Seçilen içerik gösterilir ve oynatıcıya erişim sürer. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan düzen modelini açıklar. Her YouTube sayfa türünde, gömülü sayfada veya tarayıcıda canlı test yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Üç sekme hedefini YouTube'un mevcut kapsayıcılarıyla eş zamanlı tutun.
- Depolama yedek davranışını koruyun.
- Sayfa bağlamı yürütmesini ve çerçeve kapsamını yeniden kontrol edin.
- Mevcut sayfa öğelerini taşımak yeterliyse gereksiz kopyalamadan kaçının.
- Canlı sohbet ve kimlik sayfası hariç tutmalarını doğru tutun.
- Sekmeler, kalıcılık veya desteklenen sayfa türleri değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Açıklama, yorum ve öneriler için ilk bağımsız sekmeli düzen sürümü. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-YouTube-Tabbed-Watch-Layout.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Tabbed-Watch-Layout.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
