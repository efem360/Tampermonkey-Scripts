<div align="center">

# ✦ efem360 YouTube Yorum Sütunu ve Düzen Temizliği

### Yorumları Videonun Yanına Taşıma ve İzleme Sayfasını Sadeleştirme

**Masaüstü izleme sayfasında yorum alanını video sütunu ile öneriler arasına taşıyan; seçili tanıtım ve yardımcı arayüz öğelerini gizleyen userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube masaüstü izleme sayfasında yorumlar normalde ana video içeriğinin altında yer alır. İzleyici videoyu ve önerileri görünür tutarken yorumları okumak istediğinde bu yerleşim önemli miktarda kaydırma gerektirebilir.

efem360 YouTube Yorum Sütunu ve Düzen Temizliği, masaüstü izleme sayfasının düzenini değiştirerek yorum alanını ana video sütunu ile öneri sütunu arasındaki alana taşır.

Stil sayfası ayrıca görsel kalabalığı azaltmak için seçili tanıtım, kart ipucu, topluluk gönderisi ve öneri filtresi öğelerini gizler.



## Arşiv Kaynak Kopyası

Bu dizin, Comment Column and Layout Cleanup userscript'inin YouTube ControlPanel kaynak koleksiyonundaki kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür. Bu kopya kaynak karşılaştırması ve ControlPanel entegrasyon çalışmaları için saklanır.

<a id="guide-features"></a>

## Temel Özellikler

- Yorum alanını videonun yanındaki ayrı bir sütuna taşır.
- Ana video ve öneri sütunlarını ayrı düzen alanları olarak korur.
- Yorum sütununu 380px olarak tanımlar.
- Sağ öneri sütununu 350px olarak tanımlar.
- Sütun aralığını 24px olarak belirler.
- Çok sütunlu düzeni en az 830px ekran genişliğinde uygular.
- Seçili tanıtım ve yardımcı kart öğelerini gizler.
- Seçili topluluk gönderisi ve öneri filtresi öğelerini gizler.
- Video veya yorum verisini değiştirmek yerine CSS düzen kuralları kullanır.

## Düzen Boyutları

Kaynak kodu şu CSS özel değişkenlerini tanımlar:

| Özellik | Değer |
|---|---|
| `--comment-column-width` | `380px` |
| `--right-column-width` | `350px` |
| `--column-spacing` | `24px` |
| Düzen eşiği | `830px` |

Yapılandırılmış eşik değerinin altında masaüstü çok sütun kuralları aynı şekilde uygulanmaz. Sonuç YouTube'un duyarlı düzenine bağlıdır.

## Sayfa Alanları

### Ana Video Sütunu

Ana sütun video oynatıcıyı ve ilişkili meta verileri korur. Stil sayfası, ana içeriğin yorum ve öneri alanlarının yanında yer alabilmesi için genişlik sınırlarını düzenler.

### Yorum Sütunu

Yorum kapsayıcısı ek sütuna taşınır. Amaç, yorum bölümünü tüm video alanının altına indirmeden yorumların okunabilmesidir.

### Öneri Sütunu

Sağ taraftaki öneri alanı ayrı genişlik sınırını korur. Genişliği ve aralığı yorum sütunuyla birlikte düzenlenir.

### Arayüz Temizliği

Stil sayfası hedeflenen kart ipuçları ve topluluk gönderisi alanları dâhil seçili tanıtım ve yardımcı öğeleri gizler. Kesin öğe listesi mevcut CSS seçicilerinde tanımlıdır.

## Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Sütun genişlikleri ve aralıkları için CSS özel değişkenlerini tanımlar.
3. İzleme sayfasındaki ana ve video altı düzen kapsayıcılarını düzenler.
4. Yapılandırılmış ekran eşiğinde çok sütun kurallarını uygular.
5. Yorum alanını taşır ve seçili arayüz öğelerini CSS ile gizler.

Script yorumları getirmez, yorum metinlerini yeniden yazmaz ve öneri verilerini değiştirmez.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Masaüstü video izleme sayfası açın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com` ve eşleşen alt alan adı deseni |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |
| Lisans | GPL-3.0 |

## Gizlilik ve Veri İşleme

- Hesap bilgisi toplanmaz.
- Yorum veya öneri verisi iletilmez.
- Harici servisle iletişim kurulmaz.
- Stil sayfası tarafından ağ isteği başlatılmaz.
- Mevcut sayfa öğelerinin sunumu ve konumu değiştirilir.

## Uyumluluk

Userscript YouTube masaüstü izleme sayfası için tasarlanmıştır. Çok sütunlu düzen en az 830px ekran genişliğini hedefler.

YouTube'un mevcut `#columns`, `#primary`, `#below`, yorum ve öneri yapılarına bağlıdır. Mobil düzenler ve gömülü oynatıcılar bu stil sayfasının hedefi değildir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Masaüstü düzeni:** Amaçlanan çok sütunlu deneyim masaüstü izleme sayfaları içindir.
2. **Eşik:** Ana sütun kuralları 830px ve üzerindeki genişliklerde uygulanır.
3. **DOM bağımlılığı:** YouTube izleme sayfası kapsayıcılarını değiştirebilir.
4. **CSS etkileşimi:** Diğer eklentiler veya özel stiller aynı düzen özelliklerini geçersiz kılabilir.
5. **Duyarlı davranış:** Dar pencerelerde bütün sütunlar için yeterli alan bulunmayabilir.
6. **Yalnızca görsel:** Script yorum veya öneri verilerini değiştirmez.
7. **Gizlenen içerik:** Bazı tanıtım veya topluluk öğeleri YouTube'dan silinmez, yalnızca gizlenir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Yorumlar videonun altında kalıyor**

- Userscript'in etkin olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- Ekran genişliğinin en az 830px olduğunu kontrol edin.
- YouTube'un yorum kapsayıcısını veya izleme sütunu kimliklerini değiştirip değiştirmediğini inceleyin.

**Sütunlar üst üste biniyor**

Düzen kullanılabilir ekran genişliğine ve tanımlı 380px/350px sütun boyutlarına bağlıdır. Diğer özel stiller de sonucu etkileyebilir.

**Tanıtım öğeleri görünmeye devam ediyor**

Temizlik yalnızca mevcut CSS seçicilerinin eşleştiği öğelere uygulanır. Yeni YouTube renderer'ı ek seçici gerektirebilir.

## Geliştirme ve Bakım

Stil sayfasını güncellerken:

- Üç genişlik/aralık değişkenini düzen kurallarıyla eş zamanlı tutun.
- Düzen yeniden tasarlanmadıkça minimum ekran eşiğini koruyun.
- Temel oynatıcı kontrollerini veya erişilebilirlik öğelerini gizlemeyin.
- YouTube izleme sayfası değişikliklerinden sonra yorum kapsayıcısının konumunu yeniden kontrol edin.
- Gizlenen arayüz öğelerinin listesini seçiciler değiştiğinde güncelleyin.

## Doğrulama Durumu

Bu belge mevcut CSS kaynağını ve meta verileri açıklar. Her ekran boyutunda, tarayıcıda veya YouTube izleme sayfası varyantında canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş masaüstü yorum sütunu düzeni ve seçili arayüz temizliği. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 lisansı kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yorum Sütunu ve Temizlik Düzeni` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://*.www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: Ek bir API kalıbı bulunmadı.

Kaynakta tanımlanan örnek DOM seçicileri: Sabit DOM seçicisi bulunmadı.

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Scripti eşleşen bir sayfada etkinleştirip başlangıç davranışını kontrol edin.
2. Ana özelliği hedef sayfa öğesi üzerinde doğrulayın.
3. DOM gözlemi varsa dinamik içerik ve SPA gezinmesi sonrasında yeniden çalışmayı kontrol edin.
4. Depolama varsa ayarların sayfa yenilemesinden sonra korunmasını doğrulayın.
5. Harici bağlantı veya bağımlılık varsa erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmadığını doğrulayın.
7. Site güncellemelerinde meta verileri ve seçicileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
