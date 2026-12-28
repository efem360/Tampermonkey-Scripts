<div align="center">

# ✦ efem360 YouTube Gökkuşağı Teması ve Animasyonlar

### Oynatıcı Kontrolleri ve Arayüz Öğeleri İçin Animasyonlu Gökkuşağı Stili

**YouTube oynatıcı kontrolleri, düğmeler, simgeler ve küçük resimlerin seçili bölümlerine animasyonlu gökkuşağı geçişleri ve etkileşim efektleri ekleyen CSS odaklı userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

efem360 YouTube Gökkuşağı Teması ve Animasyonlar, YouTube arayüzünün seçili bölümlerine renkli bir görsel stil uygular.

Stil sayfası oynatıcı kontrollerini, düğmeleri, simgeleri, küçük resimleri ve Beğen ile ilişkili alanları hedefler. Gökkuşağı görünümü oluşturmak için animasyonlu geçişler ve renk gradyanları kullanır.

Script görsel özelleştirmedir. Video oynatımını, hesap işlemlerini, önerileri veya YouTube verilerini değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen oynatıcı kontrollerine animasyonlu gökkuşağı renk geçişleri ekler.
- Seçili düğme ve simgelere gökkuşağı stili uygular.
- Küçük resim büyütme efektleri ekler.
- Beğen alanında görsel animasyonlar uygular.
- Geçiş zamanlaması için CSS özel değişkenleri kullanır.
- Stilleri document-start aşamasında uygular.
- Entegre proje uygulamasında azaltılmış hareket desteği içerir.
- Harici API veya kalıcı ayar gerektirmez.

## Görsel Alanlar

Kaynak stil sayfası YouTube arayüzündeki seçili alanlar için kurallar tanımlar:

- Oynatıcı ilerleme ve kontrol çubuğu öğeleri.
- Oynatıcı düğmeleri ve simgeleri.
- Video küçük resimleri.
- Beğen kontrolleri ve etkileşim alanları.
- Seçili sayfa arayüzü öğeleri.

Etkilenen öğelerin kesin listesi mevcut kaynak dosyasındaki seçicilere bağlıdır.

## Animasyon ve Hareket

Stil sayfası CSS özel değişkenleri üzerinden geçiş süresi ve easing fonksiyonu tanımlar.

Entegre uygulamada ayrıca `prefers-reduced-motion` kuralı bulunur. Böylece işletim sistemi/tarayıcı düzeyinde azaltılmış hareket isteyen kullanıcıların aynı animasyon davranışını zorunlu olarak yaşaması önlenir.

Görünüm tarayıcının CSS desteğine ve YouTube'un mevcut oynatıcı işaretlemesine bağlıdır.

## Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Hedeflenen YouTube seçicileri için CSS kurallarını tanımlar.
3. Stil sayfasını sayfaya ekler.
4. Tarayıcı görsel kuralları eşleşen öğelere uygular.
5. CSS geçişleri ve animasyonları yapılandırılmış özelliklere ve kullanıcının hareket tercihine göre çalışır.

Script görsel stil uygulamak için video verisi okumak veya harici servis çağırmak zorunda değildir.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Sayfayı yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Rainbow-Theme-and-Animations.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü web alan adı desenleri |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

## Gizlilik ve Veri İşleme

- Hesap bilgisi toplanmaz.
- Harici servisle iletişim kurulmaz.
- Script tarafından ağ isteği başlatılmaz.
- Kullanıcı tercihleri saklanmaz.
- Eşleşen YouTube sayfasına CSS eklenir.

## Uyumluluk

Userscript YouTube web sayfalarını hedefler ve mevcut oynatıcı, düğme, simge ve küçük resim DOM yapılarına bağlıdır.

YouTube CSS sınıflarını ve renderer yapılarını zaman içinde değiştirir. Site güncellemesinden sonra bir seçici eşleşmeyi bırakabilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **CSS seçici bağımlılığı:** Görsel efektler YouTube'un mevcut sınıf ve öğe yapılarına bağlıdır.
2. **Yalnızca görsel davranış:** Script oynatımı, hesap durumunu veya önerileri değiştirmez.
3. **Performans:** Animasyonlu efektler bazı cihazlarda çizim yükünü artırabilir.
4. **Hareket tercihi:** Azaltılmış hareket davranışı, medya sorgusu ve etkin kaynak uygulamasının tarayıcı desteğine bağlıdır.
5. **Ayar paneli yoktur:** Mevcut bağımsız sürüm efekt bazında kontrol sunmaz.
6. **Duyarlı düzen farklılığı:** Efektler oynatıcı boyutuna ve ekran genişliğine göre farklı görünebilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Gökkuşağı stili görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Geçerli sayfanın hedeflenen oynatıcı ve düğme öğelerini kullandığını kontrol edin.
- YouTube'un seçicileri değiştirip değiştirmediğini inceleyin.

**Bazı kontroller biçimleniyor, bazıları biçimlenmiyor**

Stil sayfası belirli seçicileri hedefler. YouTube'un farklı alanları farklı renderer ve sınıflar kullanabilir.

**Animasyonlar performansı etkiliyor**

Destekleniyorsa tarayıcı veya işletim sistemi azaltılmış hareket tercihini kullanın ya da userscript'i devre dışı bırakın.

## Geliştirme ve Bakım

Stil sayfasını güncellerken:

- Görsel seçicileri amaçlanan YouTube öğeleriyle sınırlı tutun.
- Azaltılmış hareket desteğini koruyun.
- Odak çerçevelerini kaldıran veya klavye erişilebilirliğini bozan genel kurallardan kaçının.
- YouTube oynatıcı güncellemelerinden sonra geçiş ve animasyonları yeniden kontrol edin.
- Yeni görsel alanlar veya hareket kuralları eklendiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve stil yaklaşımını açıklar. Her YouTube sayfasında, tarayıcıda veya cihazda canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | YouTube arayüzünün seçili öğeleri için ilk belgelenmiş gökkuşağı teması ve animasyon stil sayfası. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Gökkuşağı Teması ve Animasyonlar` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://*.www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: Ek API kalıbı bulunmadı.

Örnek DOM seçicileri: Sabit DOM seçicisi bulunmadı.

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

- [Userscript kaynak kodu](./efem360-YouTube-Rainbow-Theme-and-Animations.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
