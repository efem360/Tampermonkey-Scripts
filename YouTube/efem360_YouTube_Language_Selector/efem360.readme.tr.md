<div align="center">

# ✦ efem360 YouTube Dil Seçimi

### YouTube Arayüz Dili Tercihini Değiştirme

**YouTube'un `hl` tercihini geçerli URL ve `PREF` çerezi üzerinde güncelleyen, istem tabanlı bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Language-Selector.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube, arayüz dili tercihini `hl` parametresi üzerinden sunar. Bu userscript küçük bir istem tabanlı seçici sağlar ve seçilen dil kodunu geçerli URL'ye ve YouTube `PREF` çerezine uygular.

Script arayüz dili tercihini değiştirir. Ülke/bölge tercihini, video ses dilini, altyazı parçasını veya içerik üreticisinin sağladığı metinlerin dilini değiştirmez.

## Desteklenen Dil Kodları

Mevcut kaynak kodu şu seçenekleri tanımlar:

| Kod | Dil |
|---|---|
| `tr` | Türkçe |
| `en` | İngilizce |
| `de` | Almanca |
| `fr` | Fransızca |
| `es` | İspanyolca |
| `it` | İtalyanca |
| `pt-BR` | Portekizce (Brezilya) |
| `ru` | Rusça |
| `ja` | Japonca |
| `ko` | Korece |
| `ar` | Arapça |
| `zh-CN` | Basitleştirilmiş Çince |

Mevcut istem akışında yalnızca bu listedeki kodlar kabul edilir.

## Çalışma Şekli

1. Userscript YouTube sayfasında çalışır.
2. Desteklenen dil kodlarını içeren bir istem gösterir.
3. Varsayılan seçim `tr` değeridir.
4. Giriş iptal edilir, boş bırakılır veya listede bulunmazsa script tercihi değiştirmeden durur.
5. Geçerli kod için geçerli URL üzerindeki `hl` sorgu parametresini ayarlar.
6. Mevcut `PREF` çerezini okur ve diğer anahtar/değer kayıtlarını korur.
7. Çerez içindeki `hl` değerini günceller.
8. Çerezi bir yıllık azami yaşla `.youtube.com` alan adı için yazar ve güncellenmiş URL'ye yönlendirir.

## Dil ve Ülke Tercihi

Script arayüz dili tercihini değiştirir:

- `hl`, YouTube arayüz dilini kontrol eder.
- `gl`, ülke/bölge tercihini kontrol eder.

`hl` değerinin değiştirilmesi başka dilde sunulan video başlıklarını, açıklamaları, yorumları, sesi veya altyazıları çevirmez. Bunlar ayrı içerik ve oynatma ayarlarıdır.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u açıp scripti desteklenen bir sayfada çalıştırın.
5. İsteme desteklenen dil kodlarından birini girin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Language-Selector.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı tercih | YouTube `PREF` çerezi |
| URL tercihi | `hl` |

Script yerel tarayıcı URL ve çerez API'lerini kullanır. Tampermonkey GM API izni gerektirmez.

## Gizlilik ve Veri İşleme

- Seçilen dil kodu YouTube `PREF` çerezine yazılır.
- Aynı kod geçerli YouTube URL'sine `hl` olarak eklenir.
- Seçim projeye ait bir sunucuya gönderilmez.
- Hesap bilgisi toplanmaz.
- Harici çeviri servisi kullanılmaz.

YouTube tercihi kendi hizmet davranışı ve politikaları doğrultusunda işler.

## Uyumluluk

Meta veriler `www.youtube.com` alan adını hedefler. Çerez `.youtube.com` alan adı için yazılır.

Script, YouTube'un `hl` URL parametresini ve `PREF` çerez biçimini tanımaya devam etmesine bağlıdır.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Sabit dil listesi:** Yalnızca kaynak kodundaki kodlar kabul edilir.
2. **İstem arayüzü:** Mevcut sürüm tarayıcının yerel istemini kullanır.
3. **Yalnızca arayüz:** Video içeriğini, sesi, yorumları veya altyazıları çevirmez.
4. **Ülke ayrıdır:** YouTube'un `gl` bölge tercihini değiştirmez.
5. **Çerez davranışı:** Tarayıcı çerez kısıtlamaları tercihin kalıcılığını etkileyebilir.
6. **Dil kapsamı garantisi yoktur:** Bazı YouTube alanları veya üçüncü taraf içerikleri başka dilde kalabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**İstem görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Standart bir YouTube sayfasını yenileyin.
- Başka bir eklentinin yerel istemleri engelleyip engellemediğini kontrol edin.

**Dil kodu reddediliyor**

Desteklenen dil tablosundaki kodlardan birini aynen kullanın. `pt-BR` ve `zh-CN` değerlerindeki büyük/küçük harf ve tire kullanımına dikkat edin.

**Arayüz dili değişmiyor**

- YouTube'un güncellenmiş URL'yi kabul edip etmediğini kontrol edin.
- `PREF` çerezini inceleyin.
- Script yönlendirme yaptıktan sonra sayfayı yenileyin.
- Bazı içeriklerin özgün dilinde sunulduğunu ve bu script tarafından çevrilmediğini unutmayın.

## Geliştirme ve Bakım

Scripti güncellerken:

- Desteklenen dil listesini istem ve belge arasında eş zamanlı tutun.
- Mevcut `PREF` çerezindeki ilgisiz kayıtları koruyun.
- `hl` değerini `gl` ülke tercihinden ayrı tutun.
- YouTube değişikliklerinden sonra çerez alan adı ve gezinme davranışını yeniden kontrol edin.
- Dil kodları veya kalıcılık davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak kodunu ve meta verileri açıklar. Listelenen her dilin veya her YouTube arayüz alanının canlı ortamda test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İstem, `hl` URL parametresi ve YouTube `PREF` çerezini kullanan ilk belgelenmiş dil seçici. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Dil Seçimi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Language_Selector` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `document.cookie`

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

- [Userscript kaynak kodu](./efem360-YouTube-Language-Selector.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
