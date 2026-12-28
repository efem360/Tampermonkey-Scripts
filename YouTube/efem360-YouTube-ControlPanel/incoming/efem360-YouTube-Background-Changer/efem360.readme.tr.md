<div align="center">

# ✦ efem360 YouTube Arka Plan Değiştirici

### Özel Koyu Arka Plan ve Mavi Vurgu Stili Uygulama

**Desteklenen YouTube sayfalarına sabit arka plan görseli ve koyu/mavi görsel stil uygulayan CSS userscript'i.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Background-Changer.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

efem360 YouTube Arka Plan Değiştirici, sabit arka plan görseli ve seçili arayüz alanlarına koyu/mavi renk düzeni uygulayarak YouTube'un görsel görünümünü değiştirir.

Mevcut kaynak `i.hizliresim.com` üzerinde barındırılan uzak bir görsel kullanır ve sayfa arka planı, uygulama yüzeyleri, kenarlıklar ve vurgu renkleri için CSS kuralları ekler.

Bu görsel bir temadır. YouTube oynatımını, önerileri, hesap ayarlarını veya içerik verilerini değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Sabit tam sayfa arka plan görseli uygular.
- Alanı kaplayacak arka plan düzeni kullanır.
- Seçili YouTube kapsayıcılarına koyu yüzey uygular.
- Seçili arayüz öğelerine mavi vurgu stili ekler.
- Video veya hesap verisini değiştirmek yerine CSS enjeksiyonu kullanır.
- Userscript yöneticisi depolaması veya yapılandırma paneli gerektirmez.

## Arka Plan Görselinin Kaynağı

Mevcut kaynak kodu şu adresteki görsele başvurur:

`https://i.hizliresim.com/qp4gsji.png`

Görsel userscript dosyasına gömülü değildir. İlgili arka plan stili görüntülendiğinde tarayıcı görseli harici sunucudan ister.

Görsel barındırma servisi dosyayı kaldırır veya değiştirirse arka plan görünmeyebilir.

## Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Bir style öğesi oluşturur.
3. Sayfa arka planı ve seçili YouTube arayüz kapsayıcıları için CSS ekler.
4. Tarayıcı referans verilen görseli harici sunucudan yükler.
5. CSS eşleşen öğelere koyu/mavi stili uygular.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Sayfayı yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Background-Changer.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici görsel sunucusu | `i.hizliresim.com` |
| Kalıcı depolama | Yok |
| Lisans | GPL-3.0 |

## Gizlilik ve Harici İstekler

- Script hesap bilgisi toplamaz.
- YouTube verilerini efem360 sunucusuna göndermez.
- Tarayıcı arka plan görselini harici görsel sunucusundan ister.
- Görsel sunucusu, görsel yüklemesine ait normal istek meta verilerini alabilir.
- Script kullanıcı tarafından seçilen görseli veya hesap verisini yüklemez.

Harici görsel bağımlılığı YouTube'dan ve efem360 deposundan ayrıdır.

## Uyumluluk

Script YouTube masaüstü web sayfalarını hedefler ve mevcut sayfa kapsayıcılarına ve CSS davranışına bağlıdır.

YouTube arka plan yüzeylerini, katman bağlamlarını veya sınıf adlarını değiştirebilir. Site güncellemesinden sonra bir stil seçicisi eşleşmeyi bırakabilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Harici görsel bağımlılığı:** Arka plan görseli depo dışında barındırılır.
2. **Yerel görsel seçici yoktur:** Mevcut sürüm sabit görsel URL'si kullanır.
3. **CSS bağımlılığı:** YouTube stil sayfasının hedeflediği öğeleri ve sınıfları değiştirebilir.
4. **Kontrast:** Koyu arka plan ve mavi vurgular bazı alanlarda metin veya kontrol kontrastını etkileyebilir.
5. **Ayar paneli yoktur:** Mevcut sürüm görsel veya renk kontrolü sunmaz.
6. **Yalnızca görsel:** YouTube işlevlerini veya hesap durumunu değiştirmez.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Arka plan görseli yüklenmiyor**

- Harici görsel URL'sinin hâlâ kullanılabilir olduğunu kontrol edin.
- Görsel isteğine ait tarayıcı ağ hatalarını inceleyin.
- Userscript'in etkin olduğunu ve sayfanın yenilendiğini doğrulayın.

**Bazı sayfa alanları varsayılan arka planda kalıyor**

CSS seçili kapsayıcıları hedefler. YouTube yeni kapsayıcı eklemiş veya sınıfları değiştirmiş olabilir.

**Metin veya kontroller zor okunuyor**

Varsayılan YouTube stiline dönmek için userscript'i devre dışı bırakın. Mevcut sürüm kontrast kontrolü sunmaz.

## Geliştirme ve Bakım

Scripti güncellerken:

- Harici görsel hedefini belgede açık tutun.
- Uzun süreli kullanılabilirlik gerekiyorsa depo tarafından kontrol edilen veya yerel bir görsel varlığını tercih edin.
- CSS kurallarını amaçlanan YouTube kapsayıcılarıyla sınırlı tutun.
- Stil değişikliklerinden sonra kontrastı ve odak görünürlüğünü kontrol edin.
- Temel kontrolleri örten genel kurallardan kaçının.
- Görsel kaynağı veya tema kuralları değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve CSS davranışını açıklar. Harici görsel sunucusunun sürekli kullanılabilir olacağı veya tüm YouTube düzenlerinde canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş sabit arka plan ve koyu/mavi YouTube stili. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Youtube Arka Planı Değiştir` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://youtube.com/*`<br>`*://*.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Background-Changer/efem360-YouTube-Background-Changer.js` |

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

- [Userscript kaynak kodu](./efem360-YouTube-Background-Changer.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
