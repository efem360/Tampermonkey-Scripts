<div align="center">

# ✦ efem360 Instagram Hikâye Görüldü Bilgisi Engelleyici

**Instagram'ın hikâye görüntüleme etkinliğini bildirmek için kullandığı belirli istekleri yakalamayı amaçlayan odaklı bir userscript.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.0](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)](./efem360-Instagram-Block-Story-Seen-Status.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Block_Story_Seen_Status/efem360-Instagram-Block-Story-Seen-Status.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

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
  - [Scriptin Değiştirdiği Davranış](#chapter-implementation-1)
  - [İstek Eşleştirme Mantığı](#chapter-implementation-2)
  - [İzinler ve Sayfa Bağlamı](#chapter-implementation-3)
  - [Kaynak Kod Düzeyinde Teknik Başvuru](#chapter-implementation-4)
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

efem360 Instagram Hikâye Görüldü Bilgisi Engelleyici, Instagram web istemcisinin hikâye görüntüleme bilgisini bildirmek için gönderdiği belirli mutation isteklerinin iletilmesini engellemeyi amaçlar.

Uygulama özellikle üç bilinen mutation adını hedefler:

- `PolarisAPIReelSeenMutation`
- `PolarisStoriesV3SeenDirectMutation`
- `PolarisStoriesV3SeenMutation`

Eşleşen bir metin gövdesi algılandığında, sayfanın kullandığı ağ API'sine göre farklı bir müdahale uygulanır.

Bu işlem istek yakalamadır; Instagram'ın bir hikâye görüntülemesini hiçbir koşulda kaydetmeyeceğine dair garanti değildir. Instagram istek adlarını, yük verisi biçimlerini, taşıma yöntemlerini ve sunucu tarafı davranışlarını önceden haber vermeden değiştirebilir.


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
| İstenen izinler | `unsafeWindow` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et.

<a id="chapter-requirements-1"></a>

### Desteklenen Sayfalar ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| Gerekli izin | `unsafeWindow` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici kütüphane | Yok |
| Scriptin kullandığı harici servis | Yok |

Erken çalıştırma zamanı, ilgili istekler başlamadan önce sarmalayıcıların kurulmasını amaçlar. Gerçek sıralama yine de tarayıcıya ve userscript yöneticisinin yürütme ortamına bağlıdır.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Block_Story_Seen_Status/efem360-Instagram-Block-Story-Seen-Status.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `1.0.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-Instagram-Block-Story-Seen-Status.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Test hesabıyla bir hikâye aç.
2. **Beklenen sonuç.** Hikâye açılır. Betik yalnızca tanıdığı isteklere etki eder.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Scriptin Değiştirdiği Davranış

Userscript, sayfa bağlamındaki iki ağ metodunu sarmalar:

| API | Eşleşen istek için davranış |
|---|---|
| `XMLHttpRequest.prototype.send` | Özgün gönderim metodu çağrılmadan önce eşleşen XHR isteğini iptal eder. |
| `window.fetch` | Eşleşen isteği iletmek yerine boş nesne içeren yerel HTTP 200 JSON yanıtı döndürür. |
| Eşleşmeyen istekler | Özgün uygulama üzerinden devam eder. |

Script bütün istekleri değiştirmez, Instagram trafiğinin tamamını engellemez ve ilgisiz hesap etkinliklerine müdahale etmez.

<a id="chapter-implementation-2"></a>

### İstek Eşleştirme Mantığı

Eşleştirici yalnızca metin türündeki istek gövdelerini kabul eder. Gövdenin, yukarıda listelenen üç mutation tanımlayıcısından birini içerip içermediğini kontrol eder.

Mevcut uygulama GraphQL değişkenlerini ayrıştırmaz veya rastgele iç içe nesneleri incelemez. Kendisine verilen metin üzerinde alt dize kontrolü yapar.

#### XMLHttpRequest

Özgün `send` metodu sarmalayıcı kurulmadan önce saklanır. Gövde bilinen mutation adlarından biriyle eşleşirse XHR iptal edilir ve özgün gönderim metodu çalıştırılmaz. Eşleşme yoksa özgün metot mevcut argümanları ve çağıran nesneyi koruyarak çağrılır.

#### Fetch

Sayfanın özgün `fetch` metodu saklanır. `init.body` alanı eşleşen bir metinse sarmalayıcı yerel olarak oluşturulan bir `Response` döndürür:

- Durum kodu: `200`
- İçerik türü: `application/json`
- Yanıt gövdesi: `{}`

Diğer fetch çağrıları özgün fonksiyona aktarılır.

Gövdesi `init.body` içinde metin olarak verilmeyen bir `Request` nesnesi mevcut eşleştirici tarafından okunmaz.

<a id="chapter-implementation-3"></a>

### İzinler ve Sayfa Bağlamı

Script, yalnızca userscript sanal alanını değiştirmek yerine sayfanın kendi `fetch` ve `XMLHttpRequest` uygulamalarına erişmek için `unsafeWindow` kullanır.

Bu erişim, seçilen istek yakalama yöntemi için gereklidir. Aynı zamanda scriptin Instagram sayfalarında etkin olduğu sürece ortak sayfa bağlamındaki metotları değiştirdiği anlamına gelir.

Ek Tampermonkey depolama, pano, indirme veya alanlar arası istek izni tanımlanmamıştır.

<a id="chapter-implementation-4"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Hikaye Görüldü Bilgisini Engelle` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `unsafeWindow` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Block_Story_Seen_Status` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Block_Story_Seen_Status/efem360-Instagram-Block-Story-Seen-Status.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Block_Story_Seen_Status/efem360-Instagram-Block-Story-Seen-Status.js` |

#### Kaynakta Kullanılan Tarayıcı API'leri

- `XMLHttpRequest`
- `unsafeWindow`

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

### İzinler ve sayfa bağlamı

Betik `unsafeWindow` ile Instagram sayfasının `fetch` ve `XMLHttpRequest` yöntemlerine erişir. Yöntemler betik etkinken eşleşen sayfanın bağlamında değiştirilir. Tanımlı mutasyon adları için istek gövdesine bakılır. Diğer istekler tarayıcının özgün yöntemine iletilir.

| Başlık bildirimi | Değer |
|---|---|
| Harici bağlantı izni, `@connect` | belirtilmemiş |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### Gizlilik ve Veri İşleme

- Script Instagram hesabı bilgilerini toplamaz veya saklamaz.
- Projeye ait bir sunucuya veri göndermez.
- Uzak JavaScript kütüphanesi yüklemez.
- Ayrı analiz veya telemetri bağlantısı oluşturmaz.
- Yalnızca eşleştirme amacıyla sarmaladığı metotlara verilen istek gövdesini inceler.
- Eşleşmeyen istekleri özgün tarayıcı metoduna aktarır.

Bu açıklamalar yalnızca userscript'in kendi uygulamasını tanımlar. Instagram'ın hesap ve etkinlik verilerini toplama, saklama veya işleme biçimini açıklamaz.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Sınırlamalar ve Uyumluluk

Uygulamanın önemli sınırları vardır:

1. **Yalnızca bilinen tanımlayıcılar:** Yapılandırılmış üç metin dışında kalan mutation adları eşleştirilmez.
2. **Yalnızca metin gövdeleri:** Metin olmayan gövdeler yok sayılır.
3. **Fetch Request gövdeleri:** Bir `Request` nesnesinin içinde taşınan gövde mevcut uygulamada okunmaz.
4. **Site güncellemeleri:** Instagram mutation adlarını, yük verisi yapısını veya istek yolunu değiştirebilir.
5. **Sentetik fetch yanıtı:** İstemci yerel olarak oluşturulan başarılı bir yanıt alır. Bu, sunucunun hikâye görüntüleme olayını kabul veya reddettiğini kanıtlamaz.
6. **Sunucu tarafı davranış:** Script, Instagram tarafından önceden işlenmiş olayları veya sunucuda uygulanan kuralları kontrol edemez.
7. **Çalışma ortamı farkları:** Sayfa bağlamına erişim ve API sarmalama davranışı tarayıcılar ile userscript yöneticileri arasında değişebilir.

Dolayısıyla script, yalnızca tanıdığı istek biçimleri için en iyi çaba esasına dayalı bir yakalama sağlar.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Script çalışıyor gibi görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Açık adresin tanımlı Instagram alan adlarından biri olduğunu kontrol edin.
- Scriptin gömülü bir çerçevede değil, üst düzey sayfada çalıştığını doğrulayın.
- Instagram'ın mutation adlarını veya istek biçimini değiştirip değiştirmediğini kontrol edin.

**Instagram'ın diğer işlevlerinde beklenmeyen davranış oluşuyor**

- Userscript'i geçici olarak devre dışı bırakıp sayfayı yenileyin.
- `fetch` veya XHR metodlarını saran başka bir eklenti ya da userscript olup olmadığını kontrol edin.
- Sorunun kaynağını belirlemeden önce yalnızca bu userscript etkin durumdayken test edin.

**Mutation yakalanmıyor**

Mevcut eşleştirici, bilinen tanımlayıcılardan birini içeren metin gövdesi gerektirir. Farklı tanımlayıcı veya taşıma biçimi kullanan istekler mevcut kapsamın dışındadır.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Test hesabıyla bir hikâye aç. Hikâye açılır. Betik yalnızca tanıdığı isteklere etki eder. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge mevcut kaynak kodunun davranışını açıklar. Canlı Instagram tarayıcı oturumunda uçtan uca test yapıldığı veya her hikâye görüntüleme bildirim yolunun engellendiği iddiasında bulunmaz.

Statik kaynak incelemesi ile canlı tarayıcı doğrulaması farklı işlemlerdir. Scriptin yüklenmesi, Instagram'ın güncel hikâye görüntüleme sisteminin eşleşen isteklerden birini kullandığını kanıtlamaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Bu script üzerinde değişiklik yaparken:

1. Yeni istek davranışı doğrulanmadıkça dar mutation izin listesini koruyun.
2. Yalnızca bir payload içinde ad eşleşmesi görülmesine dayanarak mutation'ın engellendiğini ileri sürmeyin.
3. XHR ve fetch davranışlarını belgelerde ayrı açıklayın.
4. Instagram web istemcisi değiştiğinde yakalama davranışını yeniden kontrol edin.
5. Mutation listesi, eşleştirme kuralları veya sentetik yanıt değişirse bu belgeyi güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Üç mutation tanımlayıcısı ve fetch/XHR yakalama davranışını içeren ilk belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-Instagram-Block-Story-Seen-Status.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

Proje **Kemal Kalender (efem360)** tarafından yürütülmektedir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-Instagram-Block-Story-Seen-Status.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
