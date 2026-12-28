<div align="center">

# ✦ efem360 YouTube Kompakt İzleme Görünümü

### Öneri Yan Sütununun Kapladığı Alanı Azaltma

**YouTube masaüstü izleme sayfasındaki öneri sütununu, küçük resim boyutlarını ve başlık tipografisini küçülterek daha kompakt hâle getiren CSS userscript'i.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Compact-Watch-Layout.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube izleme sayfasında önerilen videolar yan sütunda gösterilir. YouTube'un geçerli düzenine bağlı olarak bu sütundaki küçük resimler ve başlıklar istenenden fazla alan kaplayabilir.

efem360 YouTube Kompakt İzleme Görünümü, öneri kartlarının görsel kapladığı alanı azaltmak ve başlıklarını daha kompakt hâle getirmek için CSS düzenlemeleri uygular.

Script yalnızca sunumu değiştirir. Video oynatımını, önerileri, izleme geçmişini, hesap ayarlarını veya ağ isteklerini değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- YouTube masaüstü izleme sayfasını hedefler.
- Öneri küçük resimlerinin görüntülenen boyutunu küçültür.
- Öneri başlıklarının tipografisini düzenler.
- Video verisini değiştirmek yerine CSS geçersiz kılmaları kullanır.
- Userscript başladığında stilleri uygular.
- Ayar paneli veya kullanıcı yapılandırması gerektirmez.
- Kalıcı tercih saklamaz.

## Düzen Değişiklikleri

Kaynak kodu, YouTube'un yeni lockup metadata başlık yapısına kompakt tipografi uygular.

Başlık kuralı şu değerleri ayarlar:

- Yazı boyutu: `1.3rem`
- Satır yüksekliği: `1.4em`

Ek stil kuralları öneri küçük resimlerinin ve çevresindeki düzenin boyutlarını küçültür.

Kesin görsel sonuç YouTube'un mevcut öneri renderer'ına ve kullanılabilir ekran genişliğine bağlıdır.

## Çalışma Şekli

1. Userscript, belge yapılandırmasında belirtilen document-idle aşamasında başlar.
2. Bir style öğesi oluşturur.
3. Öneri küçük resimlerini ve başlık öğelerini hedefleyen CSS kurallarını ekler.
4. Tarayıcı kuralları eşleşen öğelere uygular.

Scriptin veri alması veya video oynatımını gözlemlemesi gerekmez.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Bir video izleme sayfası açın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Compact-Watch-Layout.js)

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
- Tercih veya gezinme geçmişi saklanmaz.
- Yalnızca eşleşen YouTube sayfasına CSS eklenir.

## Uyumluluk

Userscript `www.youtube.com` ile eşleşir ve masaüstü izleme sayfasının öneri yan sütunu için tasarlanmıştır.

Seçiciler YouTube'un mevcut küçük resim ve lockup metadata yapılarına bağlıdır. Mobil YouTube ve gömülü oynatıcı sayfaları desteklenen eşleşmeler arasında tanımlanmamıştır.

<a id="guide-limits"></a>

## Sınırlamalar

1. **İzleme sayfası kapsamı:** Hedef masaüstü izleme sayfasıdır; YouTube'un bütün alanları değildir.
2. **Seçici bağımlılığı:** YouTube öneri renderer sınıflarını değiştirebilir.
3. **Ekran genişliği:** Kompakt düzen dar ekranlarda farklı görünebilir.
4. **Yalnızca görsel davranış:** YouTube'un hangi videoları önerdiğini değiştirmez.
5. **Yapılandırma yoktur:** Mevcut sürüm küçük resim veya yazı boyutu kontrolü sunmaz.
6. **Kalıcı ayar yoktur:** Kullanıcı tarafından seçilen düzen tercihi saklanmaz.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Yan sütun değişmiyor**

- Scriptin etkin olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- Geçerli sayfanın hedeflenen öneri düzenini kullandığını kontrol edin.
- YouTube'un küçük resim veya başlık sınıf adlarını değiştirip değiştirmediğini inceleyin.

**Yalnızca başlıklar veya küçük resimler değişiyor**

Stil sayfası ayrı düzen öğelerini hedefler. YouTube güncellemesi bir seçiciyi etkilerken diğerini değiştirmemiş olabilir.

**Düzen gereğinden kompakt**

YouTube'un varsayılan görünümüne dönmek için userscript'i devre dışı bırakın. Mevcut sürümde öğe bazlı ayar bulunmaz.

## Geliştirme ve Bakım

Stil sayfasını güncellerken:

- Küçük resim ve başlık kurallarını öneri yan sütunuyla sınırlı tutun.
- Ana video oynatıcısını veya ilgisiz sayfa kartlarını etkileyen geniş seçicilerden kaçının.
- Tipografiyi YouTube'un güncel lockup renderer'ına göre doğrulayın.
- Sonucu yaygın masaüstü ekran genişliklerinde yeniden kontrol edin.
- Seçiciler veya görsel değerler değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve CSS davranışını açıklar. Her YouTube düzeninde veya ekran boyutunda canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İzleme sayfası yan sütunu için ilk belgelenmiş kompakt stil düzenlemesi. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Kompakt İzleme Görünümü` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Compact_Watch_Layout` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `setInterval`

Örnek DOM seçicileri: Sabit seçici bulunmadı.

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

- [Userscript kaynak kodu](./efem360-YouTube-Compact-Watch-Layout.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
