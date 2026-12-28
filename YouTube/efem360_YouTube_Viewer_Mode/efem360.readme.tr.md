<div align="center">

# ✦ efem360 YouTube İzleyici Modu

### İzleyici Arayüzündeki İçerik Üretici Girişlerini Gizleme

**Seçili YouTube Studio, Yükle ve Oluştur girişlerini gizleyen ve bu üretici rotalarına doğrudan geçişleri YouTube ana sayfasına yönlendiren userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Viewer-Mode.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube arayüzünde Studio, Yükle ve Oluştur gibi içerik üreticisine yönelik girişler bulunabilir. Yalnızca içerik izlemek ve gezinmek isteyen kullanıcılar bu kontrolleri gizlemeyi tercih edebilir.

efem360 YouTube İzleyici Modu, seçili içerik üretici bağlantılarını gizler ve `/studio`, `/upload` ve `/create` rotalarına doğrudan geçişleri YouTube ana sayfasına yönlendirir.

Bu işlem tarayıcıda uygulanan bir arayüz kısıtlamasıdır. Hesabın içerik üretici izinlerini kaldırmaz veya YouTube'daki kullanıcı rolünü değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Hedefi `/studio`, `/upload` veya `/create` ile başlayan bağlantıları gizler.
- İçerik üretici etiketleri için seçili aria-label, title ve görünür metin değerlerini kontrol eder.
- Eşleşen öğeleri gizlemek için CSS sınıfı kullanır.
- İlk sayfayı tarar.
- MutationObserver ile sonradan eklenen öğeleri izler.
- Desteklenen içerik üretici rotalarına doğrudan girişleri `/` adresine yönlendirir.
- Harici API veya kalıcı depolama gerektirmez.

## Gizlenen Arayüz Öğeleri

Kaynak kodu bağlantıları ve seçili öğeleri şu ifadeler açısından kontrol eder:

- Studio rotaları.
- Yükleme rotaları.
- Oluşturma rotaları.
- `create`, `oluştur`, `upload` veya `video yükle` ifadelerini içeren etiketler.

Metin eşleştirmesi geniş kapsamlıdır; bu ifadeleri içeren ilgisiz öğeler de gizlenebilir.

## Doğrudan Rota İşleme

Geçerli pathname şu rota bölümlerinden biriyle başlıyorsa:

- `/studio`
- `/upload`
- `/create`

script mevcut konumu YouTube ana sayfasıyla değiştirir.

Bu yönlendirme tarayıcıda gerçekleşir. YouTube'un Studio veya yükleme işlevlerini silmez.

## Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Script tarafından işaretlenen öğeleri gizleyen CSS sınıfını ekler.
3. Geçerli sayfayı eşleşen bağlantı ve etiketler için tarar.
4. Eşleşen öğelere gizleme sınıfı uygular.
5. MutationObserver sonradan eklenen öğeleri tarar.
6. Geçerli yol desteklenen içerik üretici rotalarından biriyse ana sayfaya yönlendirir.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. YouTube'u yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Viewer-Mode.js)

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
- Ağ isteği başlatılmaz.
- Kullanıcı tercihi saklanmaz.
- Script bağlantı hedeflerini ve seçili sayfa etiketlerini okuyarak eşleşen öğeleri gizler.

## Uyumluluk

Userscript `www.youtube.com` alan adını hedefler.

YouTube'un mevcut bağlantı rotalarına, aria-label/title niteliklerine ve görünür metinlerine bağlıdır. İçerik üretici arayüzü ifadeleri veya gezinme yapısını değiştirebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Metin eşleştirmesi:** Geniş anahtar kelime eşleştirmesi, yapılandırılmış ifadeleri içeren ilgisiz öğeleri de gizleyebilir.
2. **Rota kapsamı:** Yalnızca listelenen içerik üretici rotaları yönlendirilir.
3. **DOM bağımlılığı:** YouTube bağlantı yapılarını veya etiketleri değiştirebilir.
4. **Yalnızca tarayıcı tarafı:** Script hesap izinlerini veya sunucu tarafı erişimi değiştirmez.
5. **Ayar paneli yoktur:** Mevcut sürüm izin listesi veya kontrol bazlı yapılandırma sunmaz.
6. **Kalıcı tercih yoktur:** Kullanıcı ayarı saklanmaz.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**İçerik üretici bağlantıları görünmeye devam ediyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Bağlantı hedefini, aria-label, title ve görünür metni kontrol edin.
- YouTube'un içerik üretici gezinme öğelerini değiştirip değiştirmediğini inceleyin.

**İlgisiz bir öğe gizleniyor**

Script seçili içerik üretici ifadeleri için geniş metin eşleştirmesi kullanır. Öğenin etiketini ve kaynak eşleştirme kuralını inceleyin.

**Studio rotasına doğrudan geçiş yönlendirilmiyor**

Geçerli pathname'in desteklenen rota bölümlerinden biriyle başladığını ve sayfanın `www.youtube.com` üzerinde olduğunu doğrulayın.

## Geliştirme ve Bakım

Scripti güncellerken:

- Rota izin/engelleme mantığını açık tutun.
- İlgisiz arayüz öğelerini gizlememek için geniş metin eşleştirmesini gözden geçirin.
- YouTube arayüz güncellemelerinden sonra içerik üretici bağlantı seçicilerini yeniden kontrol edin.
- Yönlendirmeyi amaçlanan rota önekleriyle sınırlı tutun.
- Rota kapsamı veya eşleştirme anahtar kelimeleri değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve davranışı açıklar. Her YouTube hesabında, dilinde veya gezinme durumunda canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş izleyici modu filtreleme ve içerik üretici rotası yönlendirmesi. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube İzleyici Modu` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Viewer_Mode` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: Sabit DOM seçicisi bulunmadı.

### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı depolama çağrısı bulunmadı.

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

- [Userscript kaynak kodu](./efem360-YouTube-Viewer-Mode.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
