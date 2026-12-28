<div align="center">

# ✦ efem360 YouTube Yapay Zekâ İçerik Filtresi

### YouTube'un "Yapay Zekâ ile Oluşturuldu" Etiketine Göre Filtreleme

**YouTube'un sunduğu yapay zekâ açıklama etiketine göre desteklenen video ve Shorts kartlarını filtreleyen bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-AI-Content-Filter.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube, yapay zekâ ile üretildiği veya değiştirildiği belirtilen içeriklerde "Yapay zekâ ile oluşturuldu" açıklaması gösterebilir. Bu userscript, YouTube'un sunduğu etiketi kullanarak desteklenen video ve Shorts kartlarına seçilen filtreleme modunu uygular.

Kullanılabilir modlar:

- Etiketli içerikleri gizle.
- Etiketli içerikleri soluklaştır.
- Yalnızca etiketli içerikleri göster.

Script; videonun karelerini, sesini, başlığını, açıklamasını veya içerik üreticisinin davranışını bağımsız olarak analiz ederek yapay zekâ üretimi olup olmadığını belirlemez. YouTube'un sayfa verilerinde ve arayüzünde sunduğu açıklama bilgisine dayanır.

<a id="guide-features"></a>

## Temel Özellikler

- YouTube içeriklerindeki desteklenen yapay zekâ açıklama etiketlerini algılar.
- Desteklenen video kartlarını filtreler.
- Desteklenen Shorts kartlarını filtreler.
- Gizleme modu sunar.
- Soluklaştırma modu sunar.
- Yalnızca etiketli içerikleri gösteren ters filtre modu sunar.
- Seçili modu userscript depolaması üzerinden saklar.
- Mod seçimi için Tampermonkey menü komutları sunar.
- Eşleşen içeriklerin stilini değiştirir; videonun kendisini değiştirmez.

## Filtreleme Modları

| Mod | Davranış |
|---|---|
| Gizle | Yapay zekâ açıklama etiketi taşıdığı algılanan kartları gizler. |
| Soluklaştır | Etiketli kartların görsel belirginliğini azaltır. |
| Yalnızca göster | Tanınan yapay zekâ etiketi bulunmayan içerikleri gizler. |

"Yalnızca göster" modu ters filtredir. YouTube'daki her yapay zekâ üretimi videonun bulunacağı anlamına gelmez; yalnızca sayfanın sunduğu ve scriptin tanıdığı etiketler kullanılır.

## Algılama Modeli

Kaynak kodu YouTube'un sağladığı açıklama verilerine dayanır.

Mevcut uygulama notları, izleme sayfasındaki video ana bilgi rozet yapısında bulunan AI açıklama etiketini tanımlar. Akış, arama ve ilişkili video listeleri aynı rozet verisini her bağlamda sunmayabilir.

Bu nedenle script, geçerli sayfada YouTube'un erişilebilir kıldığı veri ve etiketlere bağlıdır. İlgili açıklama bulunmadığında içeriği güvenilir biçimde sınıflandıramaz.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Filtreleme modunu seçmek için Tampermonkey menü komutlarını kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-AI-Content-Filter.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici API | Yok |
| Kalıcı durum | Userscript yöneticisi depolaması |

## Ayarlar ve Depolama

Seçilen filtreleme modu userscript yöneticisinin değer depolama API'si üzerinden saklanır.

Bu sayede userscript yöneticisinin depolama davranışına bağlı olarak tercih sayfa yenilemelerinden sonra da korunabilir.

Script mod seçimini Tampermonkey menü komutları üzerinden sunar. Mevcut belgelenen arayüz ayrı bir ayar panosu tanımlamaz.

## Teknik Davranış

Script desteklenen video kartlarının etiket alanlarını inceler ve kullanılabilir olduğunda yapay zekâ açıklama işaretçisini belirler.

Ardından seçilen modu uygular:

- Gizleme modu tanınan kartları görünür düzenden kaldırır.
- Soluklaştırma modu tanınan kartlara görsel stil uygular.
- Yalnızca göster modu tanınan etiketi bulunmayan kartları filtreler.

Kaynak kodu, tanımlı userscript API'leri üzerinden stil ve menü entegrasyonu içerir.

## Gizlilik ve Veri İşleme

- Script projeye ait kullanıcı hesabı sistemi tanımlamaz.
- Video bilgilerini projeye ait bir sunucuya göndermez.
- Harici sınıflandırma API'si tanımlamaz.
- Seçilen modu userscript yöneticisi depolamasında tutar.
- YouTube'un kendi açıklama verilerini kullanır.

Script, içerik üreticisinin açıklamasının doğruluğunu bağımsız olarak denetlemez.

## Uyumluluk

Script meta verilerinde listelenen masaüstü ve mobil YouTube web alan adlarıyla eşleşir. Çerçeveleri hariç tutar.

Algılama, YouTube'un rozet etiketlerine ve sayfa verilerine bağlıdır. YouTube açıklama bilgisinin sunuluş biçimini veya hangi sayfa oluşturucularının bu bilgiyi sağladığını değiştirebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Etikete bağımlılık:** Tanınan açıklama etiketi bulunmayan içerik bu yöntemle algılanamaz.
2. **Açıklama doğruluğu:** Script YouTube etiketini kullanır; içeriği bağımsız doğrulamaz.
3. **Oluşturucu farklılıkları:** İzleme sayfası, akış, arama sonuçları, ilişkili videolar ve Shorts farklı veri yapıları sunabilir.
4. **Site değişiklikleri:** YouTube rozet metnini, erişilebilirlik etiketlerini veya DOM yapısını değiştirebilir.
5. **Yapay zekâ analizi yoktur:** Script video/ses içeriğini inceleyerek yapay zekâ üretimi sınıflandırması yapmaz.
6. **Mod kapsamı:** Filtreleme yalnızca mevcut uygulamanın tanımlayabildiği kartlara uygulanır.
7. **Eksiksizlik garantisi yoktur:** Etiketsiz yapay zekâ içerikleri görünür kalabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Hiçbir kart filtrelenmiyor**

- Seçilen modun devre dışı olmadığını doğrulayın.
- YouTube'un geçerli sayfada yapay zekâ açıklama etiketi sunup sunmadığını kontrol edin.
- Modu değiştirdikten sonra sayfayı yenileyin.
- YouTube'un etiket veya rozet yapısını değiştirip değiştirmediğini inceleyin.

**Normal içerik gizleniyor**

Script açıklama etiketini takip eder. YouTube'un etiketlediği ancak filtrelemek istemediğiniz içerikler varsa userscript menüsünden başka bir mod seçin.

**Bazı yapay zekâ içerikleri görünmeye devam ediyor**

YouTube'un etiketlemediği veya geçerli sayfada tanınabilir biçimde sunmadığı yapay zekâ içerikleri script tarafından algılanamaz.

## Geliştirme ve Bakım

Scripti güncellerken:

- Gizle, soluklaştır ve yalnızca göster davranışlarını ayrı tutun.
- Etiket algılamasını güncel YouTube sayfa verileriyle doğrulayın.
- Scripti yapay zekâ içerik sınıflandırıcısı olarak tanımlamayın.
- Açıklama kaynağına ilişkin sınırlamayı belgelerde koruyun.
- Meta veri veya depolama anahtarları değiştiğinde menü komutlarını ve saklanan mod davranışını yeniden kontrol edin.
- Desteklenen kart türleri veya algılama kuralları değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan algılama modelini açıklar. Her YouTube sayfa oluşturucusunun veya yapay zekâ açıklama varyantının canlı ortamda test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Tanınan yapay zekâ açıklama etiketleri için gizle, soluklaştır ve yalnızca göster modlarını içeren ilk belgelenmiş sürüm. |

## Atıf

Kaynak kodundaki açıklamalar, projenin masteranza tarafından geliştirilen Weedout for YouTube çalışmasının userscript uyarlaması olduğunu belirtir. Özgün projenin lisans ve atıf koşulları için kaynak dosyayı inceleyin. efem360 uyarlamasının bakımı **Kemal Kalender** tarafından yürütülür.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yapay Zeka İçerik Filtresi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand`<br>`GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_AI_Content_Filter` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM_getValue/GM_setValue`, `localStorage/sessionStorage`

Kaynakta tanımlanan seçici örnekleri: Sabit seçici bulunmadı.

### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `slopout_`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlatmayı ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa yeniden yükleme sonrasında kalıcılığı doğrulayın.
4. Harici izin ve bağımlılıkların erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde çalışmadığını doğrulayın.
6. Site güncellemelerinde seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-AI-Content-Filter.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
