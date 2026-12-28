<div align="center">

# ✦ efem360 Instagram Video Scrub Bar

### Özel Zaman Çizgisi, Tampon İlerlemesi ve Oynatma Hızı Kontrolleri

**Instagram akış ve Reels videolarına sürüklenebilir zaman çizgisi, zaman bilgisi, hız seçimi ve klavye ile sarma özellikleri ekleyen video kontrol userscript'i.**

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-2.1.11-2563EB?style=for-the-badge)](./efem360-Instagram-Video-Scrub-Bar.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Instagram'ın yerleşik video arayüzü, akış ve Reels oynatımında her zaman istenen sarma hassasiyetini veya oynatma hızı kontrollerini sunmayabilir.

efem360 Instagram Video Scrub Bar, uygun video kapsayıcılarına özel bir kontrol çubuğu ekler. Sürüklenebilir zaman çizgisi, mevcut/toplam süre bilgisi, tamponlanan bölüm göstergesi, oynatma hızı seçimi ve etkin video için klavye ile sarma özellikleri sağlar.

Script tarayıcı tarafındaki video kontrollerini değiştirir. Video indirmez, hesap ayarlarına müdahale etmez ve medyayı harici bir servise göndermez.

<a id="guide-features"></a>

## Temel Özellikler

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

## Oynatma Kontrolleri

### Zaman Çizgisinde Sarma

Özel zaman çizgisi videonun süresini temsil eder. İşaretçiyle etkileşim hedef konumu seçer ve video oynatma zamanını günceller.

Kullanıcı zaman çizgisi üzerinde işlem yaparken bilgi balonu hedef zamanı ve toplam süreyi gösterir.

### Tamponlanan Bölüm

Çubuk, videonun tamponlanan kısmını mevcut oynatma konumundan ayrı gösterir. Bu gösterim medya öğesinin kullanılabilir tampon aralıklarını temsil eder.

### Oynatma Hızı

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

### Klavye ile Sarma

Script etkin video için iki saniyelik sarma adımlarını destekler:

| Tuş | İşlem |
|---|---|
| Sol Ok | İki saniye geri sar |
| Sağ Ok | İki saniye ileri sar |

Klavye sarma özelliği, normal metin düzenleme işlemlerini engellememek için metin giriş alanı odakta değilken kullanılmak üzere tasarlanmıştır.

## Video Algılama ve Yaşam Döngüsü

Instagram, kullanıcı kaydırdıkça ve sayfalar arasında gezindikçe video öğelerini dinamik olarak oluşturur ve değiştirir.

Script kontrollerin bağlı kalması için birden fazla mekanizma kullanır:

- `MutationObserver`, yeni eklenen DOM içeriğini algılar.
- Video keşif işlemi uygun video öğelerini tarar.
- History/gezinme kancaları tek sayfa rota değişikliklerini takip eder.
- Periyodik tarama, ilk kontrolden sonra kullanılabilir hâle gelen videoları denetler.
- `WeakSet`, aynı video öğesine tekrar tekrar kontrol bağlanmasını önler.

Kontrol çubuğu ayrı bir genel oynatıcı yerine ilgili video/kapsayıcı ile ilişkilendirilir.

## Etkileşim Yönetimi

Script, özel zaman çizgisi için pointer etkileşimleri kullanır ve Instagram'ın yerel video kontrollerinin aynı etkileşime müdahale etmesini önlemeyi amaçlayan olay işleme yaklaşımı uygular.

Klavye ile sarma için etkin video referansı kullanılır. Sayfa değiştiğinde veya video değiştirildiğinde keşif ve bağlama mantığının yeni uygun öğeyi belirlemesi gerekir.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki JavaScript kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Instagram'ı yenileyin.
5. Desteklenen video içeren akış, Keşfet, Reels, profil veya gönderi sayfasını açın.

[Userscript kaynak kodunu aç / kur](./efem360-Instagram-Video-Scrub-Bar.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `2.1.11` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `unsafeWindow`, `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici API | Yok |
| Belgelenen kalıcı kullanıcı ayarı | Yok |

## İzinler ve Sayfa Bağlamı

Script, sayfa bağlamına erişim için `unsafeWindow`, stil sayfası eklemek için `GM_addStyle` iznini tanımlar.

Sayfa bağlamı referansı, Instagram'ın tarayıcı tarafındaki ortamıyla koordinasyon, gezinme davranışı ve scriptin yinelenen enjeksiyon koruması için kullanılır.

Script alanlar arası istek, indirme, pano veya userscript depolama izni tanımlamaz.

## Gizlilik ve Veri İşleme

- Hesap kaydı veya projeye ait arka uç hizmeti tanımlanmamıştır.
- Harici çeviri, analiz veya medya servisi kullanılmaz.
- Userscript video yüklemez.
- Kalıcı tercih deposu tanımlanmamıştır.
- Oynatma kontrolleri Instagram'ın zaten oluşturduğu video öğeleri üzerinde çalışır.

Instagram'ın kendi medya dağıtımı ve veri işleme faaliyetleri bu userscript'in kapsamı dışındadır.

## Uyumluluk

Meta veriler Instagram web alan adlarıyla eşleşir ve çerçeveleri hariç tutar. Kaynak kodu akış ve Reels video deneyimlerini ve dinamik sayfa öğelerini hedefler.

Uygulama Instagram'ın mevcut video kapsayıcılarına, sayfa rotalarına ve DOM yapısına bağlıdır. Bu yapılardaki değişiklikler kontrol çubuğunun görünmesini veya videonun tanınmasını etkileyebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **DOM bağımlılığı:** Instagram video sarmalayıcılarını ve öğe yerleşimini değiştirebilir.
2. **Video kullanılabilirliği:** Kontrol ancak uygun video öğesi mevcut olduktan sonra eklenebilir.
3. **Oynatma kısıtları:** İstenen hızın kabul edilip edilmemesini tarayıcı ve medya öğesi belirler.
4. **Klavye odağı:** Sarma kısayolları metin girişlerini veya düzenlenebilir kontrolleri engellememelidir.
5. **Kalıcı ayar yoktur:** Mevcut belgelerde kayıtlı hız tercihi veya yapılandırma paneli tanımlanmamıştır.
6. **Dinamik sayfa davranışı:** Rota değişiklikleri ve geç yüklenen videolar keşif mantığının başarılı çalışmasını gerektirir.
7. **Harici oynatıcı yoktur:** Script Instagram'ın mevcut HTML video öğelerini kontrol eder; oynatıcıyı değiştirmez.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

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

## Geliştirme ve Bakım

Scripti güncellerken:

- Oynatılan ve tamponlanan ilerleme ayrımını koruyun.
- Hız seçeneklerini kaynak kodu ve belge arasında eş zamanlı tutun.
- Bir videoya yalnızca bir kontrol çubuğu bağlandığını doğrulayın.
- Pointer olaylarının Instagram'ın yerel kontrolleriyle etkileşimini yeniden kontrol edin.
- Klavye işlemlerinin düzenlenebilir alanları dikkate aldığını doğrulayın.
- Gezinme mantığı değişirse rota kapsamı ve yaşam döngüsü belgelerini güncelleyin.

## Doğrulama Durumu

Bu belge kaynak meta verilerini ve belgelenen uygulamayı açıklar. Her Instagram rotasında, video türünde veya tarayıcıda canlı doğrulama yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.1.11 | Özel sarma, zaman/tampon göstergesi, altı oynatma hızı, klavye sarma adımları ve dinamik video keşfi içeren mevcut belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Sürükleme Çubuğu` |
| Sürüm | `2.1.11` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `unsafeWindow`<br>`GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Video_Scrub_Bar` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Video_Scrub_Bar/efem360-Instagram-Video-Scrub-Bar.js` |

### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `requestAnimationFrame`
- `setInterval`
- `setTimeout`
- `unsafeWindow`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

- `article`
- `video`
- `.ib-yt-bar`
- `.ib-yt-host`
- `.ib-yt-rate-menu.open`

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

### Depolama ve Veri Akışı

Kaynak taramasında sabit anahtarla çağrılan bir userscript/localStorage depolama işlemi bulunmadı.

Meta veride ayrıca `@connect` izni tanımlanmamıştır. Bu durum, sayfanın kendi kaynaklarına yaptığı normal istekler hakkında tek başına hüküm vermez.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Userscript'i eşleşen bir sayfada etkinleştirin ve başlangıç davranışını kontrol edin.
2. Scriptin temel özelliğini gerçek hedef öğe üzerinde doğrulayın.
3. Kaynakta `MutationObserver` varsa dinamik içerik veya SPA gezinmesi sonrasında yeniden çalıştığını kontrol edin.
4. Kaynakta depolama API'si varsa ayarların yeniden yükleme sonrasında korunup korunmadığını kontrol edin.
5. `@connect` veya `@require` tanımlıysa ilgili harici kaynağın erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmaması gerektiğini doğrulayın.
7. Site arayüzü değiştiğinde yukarıdaki seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodundan çıkarılan teknik başvuru bilgisidir; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-Instagram-Video-Scrub-Bar.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
