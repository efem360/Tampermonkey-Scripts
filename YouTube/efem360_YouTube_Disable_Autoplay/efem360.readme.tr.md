<div align="center">

# ✦ efem360 YouTube Otomatik Oynatmayı Kapat

### Desteklenen YouTube Alanlarında Otomatik Oynatmayı Önleme

**Oynatma listelerinde, kanal tanıtımlarında, ana sayfa önizlemelerinde ve Shorts içeriklerinde otomatik oynatmayı önlemeye çalışan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Disable-Autoplay.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube; oynatma listesi geçişleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts gibi çeşitli bağlamlarda otomatik oynatmayı başlatabilir.

efem360 YouTube Otomatik Oynatmayı Kapat, desteklenen oynatıcı ve önizleme öğelerini izleyerek açık kullanıcı eylemi olmadan başlamalarını önlemeye çalışır.

Script evrensel bir tarayıcı otomatik oynatma engelleyicisi değildir. Davranışı kaynak kodunun kapsadığı YouTube sayfa öğeleri ve oynatma yollarıyla sınırlıdır.

<a id="guide-features"></a>

## Temel Özellikler

- Oynatma listesi otomatik oynatma davranışını hedefler.
- Kanal tanıtım videolarını hedefler.
- Ana sayfa video önizlemelerini hedefler.
- Shorts otomatik oynatma davranışını hedefler.
- Dinamik olarak eklenen sayfa öğelerini algılar.
- Yeni öğeleri işlemek için asenkron seçici yönetimi ve MutationObserver kullanır.
- Standart masaüstü YouTube alan adında çalışır.
- Ayar paneli veya harici servis gerektirmez.

## Desteklenen Bağlamlar

Mevcut userscript açıklaması şu senaryoları tanımlar:

- Oynatma listesi videoları.
- Kanal tanıtım videoları.
- Ana sayfa önizlemeleri.
- Shorts videoları.

Diğer video oynatma bağlamları mevcut uygulama tarafından kapsanmıyor olabilir.

## Çalışma Şekli

Script YouTube'un document-idle aşamasından sonra başlar ve eşleşen öğeler için gözlemci kurar.

İlgili öğeler sayfaya eklendiğinde gözlemci bunları yapılandırılmış seçicilere göre kontrol eder ve ilgili işleme mantığını çağırır.

YouTube tam sayfa yenilemesi olmadan kaydırma ve gezinme sırasında sayfa öğelerini sık sık değiştirdiği veya eklediği için bu yaklaşım gereklidir.

Script desteklenen otomatik oynatma yollarını önlemeye çalışır. Video öğesini kaldırmaz veya tarayıcının medya motorunu devre dışı bırakmaz.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. YouTube'u yenileyip desteklenen otomatik oynatma bağlamlarını test edin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Disable-Autoplay.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

## Gizlilik ve Veri İşleme

- Hesap bilgisi toplanmaz.
- Harici servisle iletişim kurulmaz.
- Script tarafından ağ isteği başlatılmaz.
- Oynatma geçmişi veya tercih saklanmaz.
- YouTube sayfa öğeleri tarayıcı içinde yerel olarak gözlemlenir ve işlenir.

## Uyumluluk

Meta veriler `www.youtube.com` alan adını hedefler. Script YouTube'un mevcut oynatıcı, önizleme, oynatma listesi ve Shorts DOM yapılarına bağlıdır.

YouTube dinamik bir tek sayfa uygulaması olduğundan ilgili öğeler ilk sayfa yüklemesinden sonra değiştirilebilir. Gözlemci bu değişiklikleri de işlemeyi amaçlar.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Senaryo odaklı:** Yalnızca kaynak kodunun kapsadığı otomatik oynatma yolları ele alınır.
2. **Site değişiklikleri:** YouTube oynatıcı niteliklerini, önizleme renderer'larını ve Shorts davranışını değiştirebilir.
3. **Genel engelleyici değildir:** Diğer web siteleri ve ilgisiz medya öğeleri kapsam dışındadır.
4. **Kullanıcı başlatmalı oynatma:** Script otomatik başlamayı önlemeyi amaçlar; kullanıcı eylemiyle başlatılan normal oynatmayı kapatmaz.
5. **Ayar paneli yoktur:** Mevcut sürüm bağlam bazında aç/kapat ayarı sunmaz.
6. **Tam kapsam garantisi yoktur:** YouTube'un yeni otomatik oynatma yolları tanınmayabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Önizleme hâlâ otomatik başlıyor**

- Scriptin etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Önizlemenin mevcut seçicilerin kapsamadığı renderer veya öğe kullanıp kullanmadığını kontrol edin.

**Oynatma listesi videoları ilerlemeye devam ediyor**

Script her oynatma listesi/oynatıcı durumunu kapsamayabilir. YouTube'un oynatma listesi otomatik oynatma kontrolünü veya oynatıcı başlatma davranışını değiştirip değiştirmediğini inceleyin.

**Shorts otomatik ilerlemeye veya oynatmaya devam ediyor**

YouTube Shorts renderer'ını veya oynatma yaşam döngüsünü değiştirmiş olabilir. Mevcut kaynak seçicilerini ve gözlemci davranışını yeniden kontrol edin.

## Geliştirme ve Bakım

Scripti güncellerken:

- Desteklenen otomatik oynatma senaryolarını açıkça tanımlayın.
- Tek bir oynatıcı seçicisinin tüm alanları kapsadığını varsaymak yerine her senaryoyu ayrı doğrulayın.
- YouTube DOM değişikliklerinden sonra asenkron öğe keşfini yeniden kontrol edin.
- Açıkça amaçlanmadıkça kullanıcı tarafından başlatılan normal oynatmayı değiştirmeyin.
- Yeni otomatik oynatma bağlamları eklendiğinde veya kaldırıldığında bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve tanımlanan kapsamı açıklar. Her otomatik oynatma senaryosunun veya YouTube sayfa türünün canlı test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Oynatma listesi, kanal tanıtımı, ana sayfa önizlemesi ve Shorts otomatik oynatma yolları için ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Otomatik Oynatmayı Kapat` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Disable_Autoplay` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `#playlist-actions #end-actions #flexible-item-buttons`, `ytd-channel-video-player-renderer`

### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

Meta veride `@connect` izni tanımlanmamıştır.

Meta veride `@require` bağımlılığı yoktur.

### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlangıç ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa yeniden yükleme sonrasında kalıcılığı doğrulayın.
4. Harici izin ve bağımlılıkların erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde çalışmadığını doğrulayın.
6. Site güncellemelerinde seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.
## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Disable-Autoplay.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
