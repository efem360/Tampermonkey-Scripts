<div align="center">

# ✦ efem360 Instagram Video Scrub Bar

**Instagram akış ve Reels videolarına sürüklenebilir zaman çizgisi, zaman bilgisi, hız seçimi ve klavye ile sarma özellikleri ekleyen video kontrol userscript'i.**

[![Platform: Instagram](https://img.shields.io/badge/Platform-Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 2.1.12](https://img.shields.io/badge/Version-2.1.12-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360.readme.md)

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
  - [Oynatma Kontrolleri](#chapter-implementation-1)
  - [Video Algılama ve Yaşam Döngüsü](#chapter-implementation-2)
  - [Etkileşim Yönetimi](#chapter-implementation-3)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-4)
  - [İzinler ve Sayfa Bağlamı](#chapter-implementation-5)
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

Instagram'ın yerleşik video arayüzü, akış ve Reels oynatımında her zaman istenen sarma hassasiyetini veya oynatma hızı kontrollerini sunmayabilir.

efem360 Instagram Video Scrub Bar, uygun video kapsayıcılarına özel bir kontrol çubuğu ekler. Sürüklenebilir zaman çizgisi, mevcut/toplam süre bilgisi, tamponlanan bölüm göstergesi, oynatma hızı seçimi ve etkin video için klavye ile sarma özellikleri sağlar.

Script tarayıcı tarafındaki video kontrollerini değiştirir. Video indirmez, hesap ayarlarına müdahale etmez ve medyayı harici bir servise göndermez.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Desteklenen Instagram videolarının altına özel sarma çubuğu ekler.
- Zaman çizgisini tıklayarak veya sürükleyerek konum değiştirmeyi destekler.
- Sarma sırasında hedef zamanı gösteren bilgi balonu sunar.
- Tamponlanan video bölümünü oynatılan bölümden ayrı gösterir.
- 0.5x, 0.75x, 1x, 1.25x, 1.5x ve 2x hız seçenekleri sunar.
- Klavye sarma işlemlerinde etkin videoyu kullanır.
- Sol ve sağ ok tuşlarıyla iki saniyelik geri/ileri sarma yapar.
- Dinamik olarak eklenen video öğelerini algılar.
- Instagram'ın tek sayfa gezinmesini takip eder.
- Aynı videoya birden fazla kez kontrol bağlanmasını önler.
- Görsel ilerlemeyi verimli güncellemek için animation-frame zamanlaması kullanır.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-start` |
| İstenen izinler | `unsafeWindow`, `GM_addStyle` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `2.1.12` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Greasy Fork kurulumu yayın kanalını kullanır. GitHub `greasyfork-stable` dalında yayın kaynakları bulunur; geliştirme dalı güncelleme kanalı değildir. Yönetici güncellemeleri kurulum kaynağına göre yönetir.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Bir Reel aç, zaman çubuğunu sürükle ve oynatma hızı seç.
2. **Beklenen sonuç.** Video seçilen zamana gider ve seçilen hızda oynar.


---

Hız menüsünde 0.5x, 0.75x, 1x, 1.25x, 1.5x ve 2x bulunur. Düzenlenebilir alanlar dışında ok tuşları etkin videoyu iki saniye sarar. Sürüklemeyi bırakmak duraklatılmış videoyu yeniden oynatabilir. Hız tercihi bellekte tutulur; betik video olaylarında yeniden uygulayabilir. Kontrolleri kaldırmak için betiği devre dışı bırakıp sayfayı yenile.

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Oynatma Kontrolleri

#### Zaman Çizgisinde Sarma

Özel zaman çizgisi videonun süresini temsil eder. İşaretçiyle etkileşim hedef konumu seçer ve video oynatma zamanını günceller.

Kullanıcı zaman çizgisi üzerinde işlem yaparken bilgi balonu hedef zamanı ve toplam süreyi gösterir.

#### Tamponlanan Bölüm

Çubuk, videonun tamponlanan kısmını mevcut oynatma konumundan ayrı gösterir. Bu gösterim medya öğesinin kullanılabilir tampon aralıklarını temsil eder.

#### Oynatma Hızı

Hız menüsü şu seçenekleri sunar:

| Hız | Açıklama |
|---|---|
| 0.5x | Yarım hız |
| 0.75x | Dörtte üç hız |
| 1x | Normal hız |
| 1.25x | Biraz daha hızlı |
| 1.5x | Daha hızlı |
| 2x | İki kat hız |

Seçilen hız, ilgili video öğesinin oynatma hızı özelliği üzerinden uygulanır.

#### Klavye ile Sarma

Script etkin video için iki saniyelik sarma adımlarını destekler:

| Tuş | İşlem |
|---|---|
| Sol Ok | İki saniye geri sar |
| Sağ Ok | İki saniye ileri sar |

Klavye sarma özelliği, normal metin düzenleme işlemlerini engellememek için metin giriş alanı odakta değilken kullanılmak üzere tasarlanmıştır.

<a id="chapter-implementation-2"></a>

### Video Algılama ve Yaşam Döngüsü

Instagram, kullanıcı kaydırdıkça ve sayfalar arasında gezindikçe video öğelerini dinamik olarak oluşturur ve değiştirir.

Script kontrollerin bağlı kalması için birden fazla mekanizma kullanır:

- `MutationObserver`, yeni eklenen DOM içeriğini algılar.
- Video keşif işlemi uygun video öğelerini tarar.
- History/gezinme kancaları tek sayfa rota değişikliklerini takip eder.
- Periyodik tarama, ilk kontrolden sonra kullanılabilir hâle gelen videoları denetler.
- `WeakSet`, aynı video öğesine tekrar tekrar kontrol bağlanmasını önler.

Kontrol çubuğu ayrı bir genel oynatıcı yerine ilgili video/kapsayıcı ile ilişkilendirilir.

<a id="chapter-implementation-3"></a>

### Etkileşim Yönetimi

Script, özel zaman çizgisi için pointer etkileşimleri kullanır ve Instagram'ın yerel video kontrollerinin aynı etkileşime müdahale etmesini önlemeyi amaçlayan olay işleme yaklaşımı uygular.

Klavye ile sarma için etkin video referansı kullanılır. Sayfa değiştiğinde veya video değiştirildiğinde keşif ve bağlama mantığının yeni uygun öğeyi belirlemesi gerekir.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `2.1.12` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `unsafeWindow`, `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici API | Yok |
| Belgelenen kalıcı kullanıcı ayarı | Yok |

<a id="chapter-implementation-5"></a>

### İzinler ve Sayfa Bağlamı

Script, sayfa bağlamına erişim için `unsafeWindow`, stil sayfası eklemek için `GM_addStyle` iznini tanımlar.

Sayfa bağlamı referansı, Instagram'ın tarayıcı tarafındaki ortamıyla koordinasyon, gezinme davranışı ve scriptin yinelenen enjeksiyon koruması için kullanılır.

Script alanlar arası istek, indirme, pano veya userscript depolama izni tanımlamaz.

<a id="chapter-implementation-6"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Sürükleme Çubuğu` |
| Sürüm | `2.1.12` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `unsafeWindow`<br>`GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Video_Scrub_Bar` |
| Güncelleme adresi | Belirtilmemiş; kurulum kaynağı yönetir |
| İndirme adresi | Belirtilmemiş; kurulum kaynağı yönetir |

#### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `requestAnimationFrame`
- `setInterval`
- `setTimeout`
- `unsafeWindow`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

#### DOM Entegrasyon Noktaları

- `article`
- `video`
- `.ib-yt-bar`
- `.ib-yt-host`
- `.ib-yt-rate-menu.open`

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

- Hesap kaydı veya projeye ait arka uç hizmeti tanımlanmamıştır.
- Harici çeviri, analiz veya medya servisi kullanılmaz.
- Userscript video yüklemez.
- Kalıcı tercih deposu tanımlanmamıştır.
- Oynatma kontrolleri Instagram'ın zaten oluşturduğu video öğeleri üzerinde çalışır.

Instagram'ın kendi medya dağıtımı ve veri işleme faaliyetleri bu userscript'in kapsamı dışındadır.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Meta veriler Instagram web alan adlarıyla eşleşir ve çerçeveleri hariç tutar. Kaynak kodu akış ve Reels video deneyimlerini ve dinamik sayfa öğelerini hedefler.

Uygulama Instagram'ın mevcut video kapsayıcılarına, sayfa rotalarına ve DOM yapısına bağlıdır. Bu yapılardaki değişiklikler kontrol çubuğunun görünmesini veya videonun tanınmasını etkileyebilir.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **DOM bağımlılığı:** Instagram video sarmalayıcılarını ve öğe yerleşimini değiştirebilir.
2. **Video kullanılabilirliği:** Kontrol ancak uygun video öğesi mevcut olduktan sonra eklenebilir.
3. **Oynatma kısıtları:** İstenen hızın kabul edilip edilmemesini tarayıcı ve medya öğesi belirler.
4. **Klavye odağı:** Sarma kısayolları metin girişlerini veya düzenlenebilir kontrolleri engellememelidir.
5. **Kalıcı ayar yoktur:** Mevcut belgelerde kayıtlı hız tercihi veya yapılandırma paneli tanımlanmamıştır.
6. **Dinamik sayfa davranışı:** Rota değişiklikleri ve geç yüklenen videolar keşif mantığının başarılı çalışmasını gerektirir.
7. **Harici oynatıcı yoktur:** Script Instagram'ın mevcut HTML video öğelerini kontrol eder; oynatıcıyı değiştirmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Kontrol çubuğu görünmüyor**

- Userscript'in Instagram'da etkin olduğunu doğrulayın.
- Kurulumdan sonra sayfayı yenileyin.
- Geçerli sayfada video öğesi bulunduğunu kontrol edin.
- Video yüklenene kadar kaydırmayı deneyin.
- Instagram'ın video kapsayıcı yapısını değiştirip değiştirmediğini inceleyin.

**Sarma videoyu hareket ettirmiyor**

- Videonun geçerli bir süresi olduğunu doğrulayın.
- Videonun hâlâ yüklenip yüklenmediğini veya değiştirilip değiştirilmediğini kontrol edin.
- Oynatma başladıktan sonra zaman çizgisini tekrar deneyin.

**Klavye ile sarma çalışmıyor**

- Odağın metin giriş alanı, textarea veya düzenlenebilir öğe içinde olmadığından emin olun.
- Hedeflenen videonun etkin video olduğunu kontrol edin.
- Başka bir eklentinin aynı ok tuşlarını yakalayıp yakalamadığını inceleyin.

**Oynatma hızı değişmiyor**

Mevcut hızlar tarayıcının video öğesine uygulanır. Bazı medya veya tarayıcı durumları hız değişimini kısıtlayabilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Bir Reel aç, zaman çubuğunu sürükle ve oynatma hızı seç. Video seçilen zamana gider ve seçilen hızda oynar. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Yayın adayı JavaScript sözdizimi denetimini geçti; yeni canlı site veya yönetici kabul testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge kaynak meta verilerini ve belgelenen uygulamayı açıklar. Her Instagram rotasında, video türünde veya tarayıcıda canlı doğrulama yapıldığı iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Oynatılan ve tamponlanan ilerleme ayrımını koruyun.
- Hız seçeneklerini kaynak kodu ve belge arasında eş zamanlı tutun.
- Bir videoya yalnızca bir kontrol çubuğu bağlandığını doğrulayın.
- Pointer olaylarının Instagram'ın yerel kontrolleriyle etkileşimini yeniden kontrol edin.
- Klavye işlemlerinin düzenlenebilir alanları dikkate aldığını doğrulayın.
- Gezinme mantığı değişirse rota kapsamı ve yaşam döngüsü belgelerini güncelleyin.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.1.12 | Yayın meta verileri, yerelleştirilmiş ad ve açıklama, GPL-3.0-only lisans tanımı ve kararlı yayın kanalı; mevcut video kontrol davranışı korunur. |
| 2.1.11 | Özel sarma, zaman/tampon göstergesi, altı oynatma hızı, klavye sarma adımları ve dinamik video keşfi içeren mevcut belgelenmiş sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. GPL-3.0-only ile lisanslanmıştır; depo lisansını ve meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
