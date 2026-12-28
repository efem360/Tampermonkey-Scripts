<div align="center">

# ✦ efem360 YouTube Duvarkağıdı Oluştur

### Yerel Görseli YouTube Arka Planı Olarak Kullanma

**Kullanıcının bilgisayarından yerel bir JPEG görsel seçip YouTube sayfasına arka plan olarak uygulamasını sağlayan ve görseli projeye ait uzak bir sunucuya yüklemeyen userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Wallpaper-Creator.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum ve Kullanım](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

efem360 YouTube Duvarkağıdı Oluştur, kullanıcının bilgisayarından bir görsel seçmesine ve bu görseli YouTube sayfalarının arka planı olarak kullanmasına olanak tanır.

Seçilen görsel JPEG data URL biçimine dönüştürülür ve userscript yöneticisinin değer depolama API'si üzerinden saklanır. Script görseli efem360 sunucusuna yüklemez.

<a id="guide-features"></a>

## Temel Özellikler

- Userscript menü komutu üzerinden yerel dosya seçici açar.
- Mevcut uygulamada JPEG data URL kabul eder.
- Seçilen görseli sabit ve ekranı kaplayacak sayfa arka planı olarak uygular.
- Seçili YouTube uygulama kapsayıcılarını şeffaflaştırarak arka planın görünmesini sağlar.
- Görsel verisini userscript yöneticisi üzerinden saklar.
- Desteklenen sayfa yüklemelerinde kayıtlı duvarkağıdını geri yükler.
- Mevcut duvarkağıdını değiştirme veya temizleme yolu sunar.
- Saklanan veri uzunluğu için 2.600.000 karakterlik üst sınır uygular.
- Masaüstü ve mobil YouTube web alan adlarını destekler.

## Görsel Biçimi ve Boyutu

Mevcut kaynak kodu saklanan görseli JPEG data URL biçimine göre doğrular:

`data:image/jpeg;base64,...`

Kabul edilen azami veri uzunluğu 2.600.000 karakterdir.

Mevcut doğrulama kuralı diğer görsel MIME türlerini kabul etmez. Seçilen görsel beklenen JPEG data URL biçimine dönüştürülmezse uygulanmaz.

Pratik görsel boyutu sınırı; data URL uzunluğuna, tarayıcı depolama limitlerine ve userscript yöneticisinin depolama uygulamasına bağlıdır.

## Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Userscript yöneticisi API'si üzerinden saklanan duvarkağıdı verisini okur.
3. JPEG data URL biçimini ve azami uzunluğu doğrular.
4. Özel bir style öğesi oluşturur veya günceller.
5. Stil görseli sabit, ortalanmış ve alanı kaplayacak arka plan olarak ayarlar.
6. Seçili YouTube uygulama kapsayıcılarını şeffaflaştırır.
7. Kullanıcı yeni görsel seçtiğinde script yeni veriyi saklar ve uygular.
8. Kullanıcı saklanan görseli temizleyerek varsayılan sayfa görünümüne dönebilir.

<a id="guide-installation"></a>

## Kurulum ve Kullanım

1. Tanımlı GM depolama API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Yerel görsel seçmek için userscript menü komutunu kullanın.
6. Duvarkağıdını değiştirmek veya temizlemek için ilgili menü işlemini kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Wallpaper-Creator.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.youtube.com/*`, `https://m.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM.getValue`, `GM.setValue`, `GM.registerMenuCommand`, eski GM depolama karşılıkları |
| Harici API | Yok |
| Kalıcı depolama | Userscript yöneticisi değer depolaması |

## Depolama ve Gizlilik

- Seçilen görsel verisi userscript yöneticisi tarafından saklanır.
- Script görseli projeye ait sunucuya yüklemez.
- Harici görsel barındırma servisi tanımlamaz.
- Duvarkağıdı tarayıcı/userscript yöneticisi depolamasında yerel kalır.
- Duvarkağıdını temizleme işlemi scriptin depolama akışı üzerinden saklanan seçimi kaldırır.

Görsel data URL olarak saklanır. Bu, özgün sıkıştırılmış dosya boyutundan önemli ölçüde daha fazla depolama alanı kullanabilir.

## Uyumluluk

Script masaüstü ve mobil YouTube web alan adlarını hedefler.

Userscript yöneticisinin depolama API'sine, tarayıcı dosya girişi desteğine, data URL işleme davranışına ve YouTube'un mevcut uygulama kapsayıcılarına bağlıdır.

<a id="guide-limits"></a>

## Sınırlamalar

1. **JPEG doğrulaması:** Mevcut uygulama JPEG data URL kabul eder.
2. **Depolama boyutu:** Data URL yapılandırılmış azami uzunluğun altında olmalıdır.
3. **Yerel depolama kapsamı:** Görsel userscript yöneticisinde saklanır; proje bulut servisiyle eşitlenmez.
4. **Sayfa stili:** YouTube uygulama kapsayıcılarını ve arka plan stillerini değiştirebilir.
5. **Bellek/depolama kullanımı:** Büyük data URL'ler tarayıcı depolamasını ve belleğini tüketir.
6. **Uzak yükleme yoktur:** Script görseli harici görsel sunucusuna yüklemez.
7. **Otomatik dönüştürme garantisi yoktur:** Seçilen dosya doğrulama aşamasına beklenen JPEG data URL biçiminde ulaşmalıdır.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Duvarkağıdı görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Seçilen görselin JPEG olduğunu kontrol edin.
- Data URL'nin yapılandırılmış uzunluk sınırının altında olduğunu doğrulayın.
- Görseli seçtikten sonra YouTube'u yenileyin.

**Görsel reddediliyor**

Mevcut doğrulama JPEG base64 data URL bekler. Diğer MIME türleri veya aşırı uzun data URL'ler kabul edilmez.

**Arka plan sayfanın arkasında kalıyor**

YouTube uygulama kapsayıcılarını veya arka plan stillerini değiştirmiş olabilir. Mevcut kaynak seçicilerini ve sayfa DOM yapısını inceleyin.

**Tarayıcı verileri temizlendikten sonra görsel kayboluyor**

Görsel userscript yöneticisi üzerinden saklanır. Yöneticinin saklanan verilerini silmek kayıtlı duvarkağıdını da kaldırabilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- JPEG doğrulamasını ve azami veri uzunluğunu belgeyle eş zamanlı tutun.
- Harici yükleme açıkça eklenmedikçe yerel görsel işleme davranışını koruyun.
- Desteklenen userscript yöneticilerinde depolama API uyumluluğunu inceleyin.
- YouTube arayüz değişikliklerinden sonra kapsayıcı şeffaflığını yeniden kontrol edin.
- Desteklenmeyen dosya türlerinin sessizce saklanmasını önleyin.
- Görsel biçimi, boyutu veya depolama davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve uygulamayı açıklar. Her görsel boyutunda, tarayıcı depolama yapılandırmasında veya userscript yöneticisinde canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş yerel görsel seçimi, saklama ve arka plan olarak uygulama davranışı. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Duvarkağıdı Oluştur` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM.getValue`<br>`GM.setValue`<br>`GM.registerMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Wallpaper_Creator` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `GM_getValue/GM_setValue`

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

- [Userscript kaynak kodu](./efem360-YouTube-Wallpaper-Creator.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
