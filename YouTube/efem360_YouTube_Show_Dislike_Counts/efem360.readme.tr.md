<div align="center">

# ✦ efem360 YouTube Beğenmeme Sayılarını Göster

### Return YouTube Dislike Tahminlerini Görüntüleme

**Return YouTube Dislike servisinden tahmini beğenmeme verisini alıp desteklenen YouTube video ve Shorts sayfalarında Beğen kontrollerinin yanında gösteren userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Show-Dislike-Counts.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube'un standart arayüzü videolar için beğenmeme sayılarını herkese açık biçimde göstermez. Return YouTube Dislike, kendi verisi ve yöntemi üzerinden bağımsız tahminler sunar.

efem360 YouTube Beğenmeme Sayılarını Göster, bu tahmini alır ve desteklenen YouTube video ile Shorts sayfalarında Beğen kontrollerinin yanına sayı göstergesi ekler.

Görüntülenen değer resmi YouTube sayısı değildir. Gerçek beğenmeme sayısından farklı olabilir ve harici serviste verisi bulunmayan videolarda kullanılamayabilir.

<a id="guide-features"></a>

## Temel Özellikler

- Geçerli video kimliğini izleme URL'sinden veya Shorts rotasından çıkarır.
- İstek göndermeden önce video kimliği biçimini doğrular.
- Return YouTube Dislike servisinden beğenmeme verisi ister.
- Dönen tahmini YouTube Beğen kontrollerinin yanında gösterir.
- Standart izleme sayfalarını ve Shorts'u destekler.
- Alınan sonuçları geçerli sayfa oturumu boyunca bellekte önbelleğe alır.
- Gezinme farklı bir videoya geçtiğinde göstergeyi yeniden oluşturur.
- Sayfa yeniden çizildiğinde yinelenen göstergeleri önler.

## Veri Kaynağı

Script şu servisi kullanır:

`https://returnyoutubedislikeapi.com`

API, YouTube ve efem360'dan bağımsız harici bir servistir.

Script video kimliğini kullanarak ilgili oy verisini ister. Yanıt tahmini beğenmeme sayısını göstermek için kullanılır.

## Video Kimliği İşleme

Kaynak kodu video kimliğini şu alanlardan çıkarır:

- Standart izleme sayfalarında `v` sorgu parametresi.
- Shorts sayfalarında `/shorts/` sonrasındaki rota bölümü.

İstek göndermeden önce kimliği YouTube video kimlikleri için beklenen 11 karakterlik karakter kümesine göre doğrular.

Geçersiz veya eksik kimlikler API isteğinde kullanılmaz.

## Gösterge Konumu

Script, desteklenen YouTube seçicileri üzerinden Beğen/beğenmeme kontrol alanını arar.

Uygun bir bağlantı noktası bulunduğunda tahmini mevcut Beğen kontrollerinin yakınına ekler. YouTube kontrol yapısını değiştirirse seçiciler güncellenene kadar gösterge yerleştirilemeyebilir.

## İstek ve Önbellek Davranışı

- API isteği geçerli video kimliği için yapılır.
- Sonuçlar bellek içi `Map` içinde önbelleğe alınır.
- Önbellek geçerli sayfa yürütmesiyle sınırlıdır; kalıcı kullanıcı veritabanı değildir.
- Gezinme geçerli videoyu değiştirdiğinde script yeni kimliği kontrol eder ve göstergeyi günceller.
- Sayfa gözlemcisi YouTube kontrol alanını yeniden oluşturduğunda göstergenin tekrar eklenmesini sağlar.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Standart video veya Shorts sayfası açın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Show-Dislike-Counts.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Hariç tutulan alan | YouTube Music |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici servis | Return YouTube Dislike |
| Kalıcı depolama | Yalnızca bellek içi önbellek |

## Gizlilik ve Harici İletişim

- Script hesap kimlik bilgilerini toplamaz.
- Verileri efem360 sunucusuna göndermez.
- Oy verisini istemek için geçerli video kimliğini Return YouTube Dislike servisine gönderir.
- Kullanıcının izleme geçmişini yüklemez.
- Alınan değerleri geçerli sayfa oturumu boyunca bellekte tutar.

Video kimliği harici Return YouTube Dislike servisine açıklanır. Bu servisin gizlilik ve kullanılabilirlik bilgilerini ayrıca inceleyin.

## Uyumluluk

Meta veriler masaüstü ve mobil YouTube web sayfalarını hedefler ve YouTube Music'i hariç tutar.

Script şu unsurlara bağlıdır:

- YouTube'un mevcut video URL biçimleri.
- Beğen kontrolünün DOM yapısı.
- Return YouTube Dislike servisinin kullanılabilirliği ve yanıt biçimi.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Tahmini veri:** Beğenmeme değerleri resmi YouTube sayısı değil, Return YouTube Dislike tahminidir.
2. **Harici servis:** Sonuçlar üçüncü taraf API'nin kullanılabilirliğine bağlıdır.
3. **Veri kapsamı:** Bazı videolar için tahmin bulunmayabilir.
4. **DOM bağımlılığı:** YouTube Beğen kontrolü seçicilerini değiştirebilir.
5. **Rota bağımlılığı:** Video kimliği beklenen URL biçiminde bulunmalıdır.
6. **Hesap değişikliği yoktur:** Script veri gösterir; videoyu beğenmez veya beğenmezlik işlemi yapmaz.
7. **Kalıcı önbellek yoktur:** Sayfa bağlamı kapandığında bellek içi önbellek kaybolur.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Beğenmeme sayısı görünmüyor**

- Video kimliğinin geçerli olduğunu doğrulayın.
- Return YouTube Dislike servisinde video için veri bulunup bulunmadığını kontrol edin.
- API isteğine ilişkin tarayıcı ağ hatalarını inceleyin.
- YouTube'un Beğen kontrol kapsayıcısını değiştirip değiştirmediğini kontrol edin.

**Sayı başka bir kaynaktan farklı**

Görüntülenen değer bağımsız bir tahmindir. YouTube'un iç sayısıyla aynı olacağı garanti edilmez.

**Geçişten sonra gösterge kayboluyor**

YouTube Beğen kontrol alanını yeniden oluşturmuş olabilir. Gözlemcinin sayfayı tekrar işlemesi gerekir; seçici değişiklikleri script güncellemesi gerektirebilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Video kimliği doğrulamasını sıkı tutun.
- Harici API'nin bağımsız veri kaynağı olduğunu açıkça belirtin.
- Tahmini resmi YouTube sayısı olarak tanımlamayın.
- API yanıt biçimini ve Beğen kontrolü seçicilerini yeniden kontrol edin.
- Önbelleğin video kimliğine göre anahtarlanmasını sağlayın.
- Uç nokta veya desteklenen rota davranışı değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve API entegrasyonunu açıklar. Her videoda veri bulunduğu veya harici tahminin her durumda doğru olduğu iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Video kimliği doğrulama, Return YouTube Dislike sorgusu, bellek içi önbellek ve Beğen alanı göstergesini içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Return YouTube Dislike bağımsız bir üçüncü taraf servisidir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Beğenmeme Sayılarını Göster` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | `*://music.youtube.com/*` |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Show_Dislike_Counts` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setTimeout`

Örnek DOM seçicileri: `#segmented-like-button`, `ytd-segmented-like-dislike-button-renderer #top-level-buttons-computed`, `#top-level-buttons-computed`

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

- [Userscript kaynak kodu](./efem360-YouTube-Show-Dislike-Counts.js)
- [Return YouTube Dislike](https://returnyoutubedislikeapi.com/)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
