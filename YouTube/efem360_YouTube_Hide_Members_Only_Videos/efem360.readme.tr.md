<div align="center">

# ✦ efem360 YouTube Katıla Özel Videoları Gizle

### Desteklenen Akışlardan Katıla Özel Video Kartlarını Kaldırma

**Masaüstü ve mobil YouTube düzenlerinde tanınan "Katıla özel" rozetini taşıyan video kartlarını gizleyen bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.1-2563EB?style=for-the-badge)](./efem360-YouTube-Hide-Members-Only-Videos.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Katıla özel videolar, mevcut izleyicinin erişimi olmasa bile YouTube akışlarında, arama sonuçlarında, oynatma listelerinde ve öneri alanlarında görünebilir.

efem360 YouTube Katıla Özel Videoları Gizle, desteklenen video kartı yapılarını tanınan Katıla özel rozeti için tarar ve eşleşen kartı gizler.

Script yalnızca görünür sayfa düzenini değiştirir. Kanal üyeliği sağlamaz, kısıtlı oynatmanın kilidini açmaz ve izleyicinin hesap izinlerini değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen video kartlarında tanınan Katıla özel etiketlerini algılar.
- Masaüstü YouTube düzenlerinde eşleşen kartları gizler.
- Mobil YouTube düzenlerinde eşleşen kartları gizler.
- Birden fazla YouTube renderer yapısını destekler.
- Rozet metnini ve erişilebilirlik etiketi değerlerini kontrol eder.
- İlk sayfa yüklemesinden sonra eklenen içerikleri işler.
- Dinamik sayfa güncellemelerini takip etmek için MutationObserver kullanır.
- Kısıtlı kartların görünür kalma süresini azaltmak amacıyla erken çalışır.

## Algılama Kapsamı

Kaynak kodu; rich-item, video, grid, compact, playlist, reel ve yeni lockup tarzı yapılar ile mobil renderer varyantları dâhil çeşitli video kartı türlerini hedefler.

Her aday kart için script ilgili rozet alanını tanınan Katıla özel metni veya erişilebilir etiket değerleri açısından kontrol eder.

Kesin renderer kapsamı, mevcut kaynak seçicilerine ve YouTube'un sunduğu işaretlemeye bağlıdır.

## Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. YouTube sayfa içerik kapsayıcısını gözlemler.
3. Desteklenen video kartı öğelerini belirler.
4. Rozet metnini ve erişilebilirlik etiketlerini kontrol eder.
5. Katıla özel rozeti tanınırsa ilgili kartı gizler.
6. MutationObserver kaydırma, gezinme ve akış güncellemeleri sırasında eklenen kartları işler.

Scriptin üyelik verisini harici bir servisten alması gerekmez. YouTube'un sayfada zaten görüntülediği rozet bilgisini kullanır.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Ana sayfayı veya desteklenen başka bir video kartı alanını yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Hide-Members-Only-Videos.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Sürüm | `1.0.1` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

## Gizlilik ve Veri İşleme

- Script hesap bilgisi toplamaz.
- Projeye ait bir sunucuyla iletişim kurmaz.
- Harici üyelik sorgulama API'si kullanmaz.
- Kanal veya video listesi saklamaz.
- YouTube sayfasında zaten bulunan etiketleri inceler.
- İşlemi eşleşen DOM öğelerini gizlemekle sınırlıdır.

Üyelik durumunu, video erişimini ve tarayıcıya gönderdiği bilgileri YouTube yönetmeye devam eder.

## Uyumluluk

Script masaüstü ve mobil YouTube web alan adlarıyla eşleşir.

YouTube'un mevcut renderer adlarına, rozet metinlerine, erişilebilirlik etiketlerine ve sayfa kapsayıcısı yapısına bağlıdır. Yeni bir kart renderer'ı veya değişen rozet etiketi, script güncellenene kadar tanınmayabilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Rozete bağımlılık:** Kart yalnızca script Katıla özel etiketini tanıyabilirse gizlenir.
2. **Üyelik kilidini açmaz:** Script Katıla özel videolara erişim sağlamaz.
3. **Hesap değişikliği yapmaz:** Abonelikleri, üyelikleri veya izinleri değiştirmez.
4. **Renderer kapsamı:** Yeni veya alışılmadık kart türleri desteklenmeyebilir.
5. **Dil farklılığı:** Rozet ifadesi arayüz diline veya YouTube değişikliklerine göre farklılaşabilir.
6. **Dinamik içerik:** Sonradan eklenen kartların gözlemlenip işlenmesi gerekir.
7. **Yalnızca görsel filtreleme:** Kartı gizlemek videoyu YouTube'dan kaldırmaz veya kullanılabilirliğini değiştirmez.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Katıla özel kartlar görünmeye devam ediyor**

- Userscript'in etkin olduğunu doğrulayın.
- Sayfayı yenileyin.
- Kartta görünür bir Katıla özel rozeti olup olmadığını kontrol edin.
- YouTube'un rozet metnini veya renderer yapısını değiştirip değiştirmediğini inceleyin.

**Normal bir video gizleniyor**

Script tanınan rozet metnine ve erişilebilirlik etiketlerine dayanır. Kartın görünür etiketini kontrol edin ve sayfa türü ile ilgili konsol ayrıntılarını bildirin.

**Kaydırdıktan sonra filtreleme duruyor**

YouTube dinamik renderer veya sayfa kapsayıcısını değiştirmiş olabilir. MutationObserver'ın değişiklikleri almaya devam ettiğini ve yeni kart türünün kapsandığını doğrulayın.

## Geliştirme ve Bakım

Scripti güncellerken:

- Masaüstü ve mobil renderer listelerini gerçek kaynakla eş zamanlı tutun.
- Geniş metin eşleştirmesi yerine açık rozet eşleştirmesini tercih edin.
- Yalnızca hedeflenen kartın gizlendiğini doğrulayın.
- YouTube arayüzü değiştiğinde yerelleştirilmiş rozet metinlerini yeniden kontrol edin.
- Kart gizleme ile üyelik erişimini aşma arasındaki ayrımı açık tutun.
- Renderer kapsamı veya eşleştirme kuralları değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve algılama yaklaşımını açıklar. Her YouTube kart renderer'ının, dilin veya sayfa türünün canlı ortamda test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Türkçe üyelik rozetleri tanınır ve önizleme modülü kapatılırken gözlemciler ile gizleme sınıfları temizlenir. |
| 1.0.0 | Masaüstü/mobil kart algılama ve dinamik Katıla özel filtreleme içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Katıla Özel Videoları Gizle` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `ytd-rich-item-renderer`, `yt-lockup-view-model`, `[hidden]`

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

- [Userscript kaynak kodu](./efem360-YouTube-Hide-Members-Only-Videos.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
