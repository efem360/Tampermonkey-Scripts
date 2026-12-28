<div align="center">

# ✦ efem360 Instagram Hikâye Görüldü Bilgisi Engelleyici

### Belirli Hikâye Görüntüleme İsteklerinin Ağ Katmanında Engellenmesi

**Instagram'ın hikâye görüntüleme etkinliğini bildirmek için kullandığı belirli istekleri yakalamayı amaçlayan odaklı bir userscript.**

Script, bilinen üç mutation tanımlayıcısını hedefler ve eşleşen istekleri sayfa ağ API'leri üzerinden ele alır. Hikâyeleri gizlemez, görüntüleyici arayüzünü değiştirmez ve hesap ayarlarına müdahale etmez.

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-Instagram-Block-Story-Seen-Status.js)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Kurulum](#guide-installation) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

efem360 Instagram Hikâye Görüldü Bilgisi Engelleyici, Instagram web istemcisinin hikâye görüntüleme bilgisini bildirmek için gönderdiği belirli mutation isteklerinin iletilmesini engellemeyi amaçlar.

Uygulama özellikle üç bilinen mutation adını hedefler:

- `PolarisAPIReelSeenMutation`
- `PolarisStoriesV3SeenDirectMutation`
- `PolarisStoriesV3SeenMutation`

Eşleşen bir metin gövdesi algılandığında, sayfanın kullandığı ağ API'sine göre farklı bir müdahale uygulanır.

Bu işlem istek yakalamadır; Instagram'ın bir hikâye görüntülemesini hiçbir koşulda kaydetmeyeceğine dair garanti değildir. Instagram istek adlarını, yük verisi biçimlerini, taşıma yöntemlerini ve sunucu tarafı davranışlarını önceden haber vermeden değiştirebilir.

## Scriptin Değiştirdiği Davranış

Userscript, sayfa bağlamındaki iki ağ metodunu sarmalar:

| API | Eşleşen istek için davranış |
|---|---|
| `XMLHttpRequest.prototype.send` | Özgün gönderim metodu çağrılmadan önce eşleşen XHR isteğini iptal eder. |
| `window.fetch` | Eşleşen isteği iletmek yerine boş nesne içeren yerel HTTP 200 JSON yanıtı döndürür. |
| Eşleşmeyen istekler | Özgün uygulama üzerinden devam eder. |

Script bütün istekleri değiştirmez, Instagram trafiğinin tamamını engellemez ve ilgisiz hesap etkinliklerine müdahale etmez.

## İstek Eşleştirme Mantığı

Eşleştirici yalnızca metin türündeki istek gövdelerini kabul eder. Gövdenin, yukarıda listelenen üç mutation tanımlayıcısından birini içerip içermediğini kontrol eder.

Mevcut uygulama GraphQL değişkenlerini ayrıştırmaz veya rastgele iç içe nesneleri incelemez. Kendisine verilen metin üzerinde alt dize kontrolü yapar.

### XMLHttpRequest

Özgün `send` metodu sarmalayıcı kurulmadan önce saklanır. Gövde bilinen mutation adlarından biriyle eşleşirse XHR iptal edilir ve özgün gönderim metodu çalıştırılmaz. Eşleşme yoksa özgün metot mevcut argümanları ve çağıran nesneyi koruyarak çağrılır.

### Fetch

Sayfanın özgün `fetch` metodu saklanır. `init.body` alanı eşleşen bir metinse sarmalayıcı yerel olarak oluşturulan bir `Response` döndürür:

- Durum kodu: `200`
- İçerik türü: `application/json`
- Yanıt gövdesi: `{}`

Diğer fetch çağrıları özgün fonksiyona aktarılır.

Gövdesi `init.body` içinde metin olarak verilmeyen bir `Request` nesnesi mevcut eşleştirici tarafından okunmaz.

<a id="guide-installation"></a>

## Kurulum

1. Gerekli sayfa bağlamı erişimini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki JavaScript kaynak dosyasını açın.
3. Userscript'i yöneticiye ekleyin ve etkin olduğunu doğrulayın.
4. Instagram'ı normal, üst düzey bir tarayıcı sekmesinde açın veya yenileyin.

[Userscript kaynak dosyasını aç / kur](./efem360-Instagram-Block-Story-Seen-Status.js)

## Desteklenen Sayfalar ve Çalışma Ortamı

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

## İzinler ve Sayfa Bağlamı

Script, yalnızca userscript sanal alanını değiştirmek yerine sayfanın kendi `fetch` ve `XMLHttpRequest` uygulamalarına erişmek için `unsafeWindow` kullanır.

Bu erişim, seçilen istek yakalama yöntemi için gereklidir. Aynı zamanda scriptin Instagram sayfalarında etkin olduğu sürece ortak sayfa bağlamındaki metotları değiştirdiği anlamına gelir.

Ek Tampermonkey depolama, pano, indirme veya alanlar arası istek izni tanımlanmamıştır.

## Gizlilik ve Veri İşleme

- Script Instagram hesabı bilgilerini toplamaz veya saklamaz.
- Projeye ait bir sunucuya veri göndermez.
- Uzak JavaScript kütüphanesi yüklemez.
- Ayrı analiz veya telemetri bağlantısı oluşturmaz.
- Yalnızca eşleştirme amacıyla sarmaladığı metotlara verilen istek gövdesini inceler.
- Eşleşmeyen istekleri özgün tarayıcı metoduna aktarır.

Bu açıklamalar yalnızca userscript'in kendi uygulamasını tanımlar. Instagram'ın hesap ve etkinlik verilerini toplama, saklama veya işleme biçimini açıklamaz.

## Sınırlamalar ve Uyumluluk

Uygulamanın önemli sınırları vardır:

1. **Yalnızca bilinen tanımlayıcılar:** Yapılandırılmış üç metin dışında kalan mutation adları eşleştirilmez.
2. **Yalnızca metin gövdeleri:** Metin olmayan gövdeler yok sayılır.
3. **Fetch Request gövdeleri:** Bir `Request` nesnesinin içinde taşınan gövde mevcut uygulamada okunmaz.
4. **Site güncellemeleri:** Instagram mutation adlarını, yük verisi yapısını veya istek yolunu değiştirebilir.
5. **Sentetik fetch yanıtı:** İstemci yerel olarak oluşturulan başarılı bir yanıt alır. Bu, sunucunun hikâye görüntüleme olayını kabul veya reddettiğini kanıtlamaz.
6. **Sunucu tarafı davranış:** Script, Instagram tarafından önceden işlenmiş olayları veya sunucuda uygulanan kuralları kontrol edemez.
7. **Çalışma ortamı farkları:** Sayfa bağlamına erişim ve API sarmalama davranışı tarayıcılar ile userscript yöneticileri arasında değişebilir.

Dolayısıyla script, yalnızca tanıdığı istek biçimleri için en iyi çaba esasına dayalı bir yakalama sağlar.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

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

## Geliştirme ve Bakım

Bu script üzerinde değişiklik yaparken:

1. Yeni istek davranışı doğrulanmadıkça dar mutation izin listesini koruyun.
2. Yalnızca bir payload içinde ad eşleşmesi görülmesine dayanarak mutation'ın engellendiğini ileri sürmeyin.
3. XHR ve fetch davranışlarını belgelerde ayrı açıklayın.
4. Instagram web istemcisi değiştiğinde yakalama davranışını yeniden kontrol edin.
5. Mutation listesi, eşleştirme kuralları veya sentetik yanıt değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak kodunun davranışını açıklar. Canlı Instagram tarayıcı oturumunda uçtan uca test yapıldığı veya her hikâye görüntüleme bildirim yolunun engellendiği iddiasında bulunmaz.

Statik kaynak incelemesi ile canlı tarayıcı doğrulaması farklı işlemlerdir. Scriptin yüklenmesi, Instagram'ın güncel hikâye görüntüleme sisteminin eşleşen isteklerden birini kullandığını kanıtlamaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Üç mutation tanımlayıcısı ve fetch/XHR yakalama davranışını içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

Proje **Kemal Kalender (efem360)** tarafından yürütülmektedir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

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

### Kaynakta Kullanılan Tarayıcı API'leri

- `XMLHttpRequest`
- `unsafeWindow`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

Kaynakta sabit metin olarak tanımlanmış bir DOM seçicisi bulunmadı.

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

- [Userscript kaynak kodu](./efem360-Instagram-Block-Story-Seen-Status.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
