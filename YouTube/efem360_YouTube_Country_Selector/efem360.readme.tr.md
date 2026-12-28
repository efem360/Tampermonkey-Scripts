<div align="center">

# ✦ efem360 YouTube Ülke Seçimi

### YouTube Bölge Tercihini Değiştirme

**Seçilen YouTube ülke kodunu `gl` URL parametresine ve `PREF` çerezine uygulayan hafif bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Country-Selector.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube, bölgeye özel içerikleri ve bazı yerelleştirilmiş keşif alanlarını etkileyen bir bölge tercihi kullanır. Bu userscript, istem tabanlı bir ülke seçici sunar ve seçilen ülke kodunu geçerli YouTube URL'sine ve `PREF` çerezine uygular.

Script ülke/bölge tercihini değiştirir. Arayüz dilini değiştirmez; bu tercih YouTube tarafından ayrı olarak `hl` parametresiyle yönetilir.

## Desteklenen Ülke Kodları

Mevcut kaynak kodu şu seçenekleri tanımlar:

| Kod | Ülke / bölge |
|---|---|
| TR | Türkiye |
| US | Amerika Birleşik Devletleri |
| GB | Birleşik Krallık |
| DE | Almanya |
| FR | Fransa |
| CA | Kanada |
| AU | Avustralya |
| JP | Japonya |
| KR | Güney Kore |
| IN | Hindistan |
| BR | Brezilya |
| MX | Meksika |
| ES | İspanya |
| IT | İtalya |
| NL | Hollanda |
| PL | Polonya |
| RU | Rusya |

Mevcut istem akışında yalnızca bu listedeki kodlar kabul edilir.

## Çalışma Şekli

1. Userscript YouTube sayfasında çalışır.
2. Desteklenen ülke kodlarını içeren bir istem gösterir.
3. Varsayılan seçim `TR` değeridir.
4. Giriş iptal edilir, boş bırakılır veya listede bulunmazsa script tercihi değiştirmeden durur.
5. Geçerli kod için geçerli URL üzerindeki `gl` sorgu parametresini ayarlar.
6. Mevcut `PREF` çerezini okur ve diğer anahtar/değer kayıtlarını korur.
7. Çerez içindeki `gl` değerini günceller.
8. Çerezi bir yıllık azami yaşla `.youtube.com` alan adı için yazar ve güncellenmiş URL'ye yönlendirir.

YouTube'un yeni tercihi işleyebilmesi için normal sayfa gezinmesiyle yeniden yükleme yapılır.

## Ülke Tercihi ve Arayüz Dili Farkı

Script `gl` tercihini değiştirir:

- `gl`, ülke/bölge tercihini temsil eder.
- `hl`, arayüz dili tercihini temsil eder.

`gl` değerinin değiştirilmesi her öneri, trend, reklam veya arama sonucunun yalnızca seçilen ülkeye göre belirleneceğini garanti etmez. YouTube hesap, konum, geçmiş ve hizmete özgü başka sinyaller de kullanabilir.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u açıp scripti desteklenen bir sayfada çalıştırın.
5. İsteme desteklenen ülke kodlarından birini girin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Country-Selector.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı tercih | YouTube `PREF` çerezi |
| URL tercihi | `gl` |

Script standart tarayıcı URL ve çerez API'lerini kullanır. Tampermonkey GM API izni gerektirmez.

## Gizlilik ve Veri İşleme

- Seçilen ülke kodu YouTube `PREF` çerezine yazılır.
- Aynı kod geçerli YouTube URL'sine `gl` olarak eklenir.
- Seçim projeye ait bir sunucuya gönderilmez.
- Hesap bilgisi toplanmaz.
- Harici ülke sorgulama servisi kullanılmaz.

Oluşan tercihi YouTube kendi hizmet davranışı ve politikaları doğrultusunda işler.

## Uyumluluk

Meta veriler `www.youtube.com` alan adını hedefler. Çerez `.youtube.com` alan adı için yazılır.

Script, YouTube'un `gl` URL parametresini ve `PREF` çerez biçimini tanımaya devam etmesine bağlıdır.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Sabit seçenek listesi:** Yalnızca kaynak kodunda bulunan ülke kodları kabul edilir.
2. **İstem arayüzü:** Mevcut sürüm kalıcı seçim paneli yerine tarayıcının yerel istemini kullanır.
3. **Tercih, konum değildir:** Script YouTube bölge tercihini değiştirir; cihazın IP adresini veya fiziksel konumunu değiştirmez.
4. **Öneri değişkenliği:** YouTube ek hesap ve konum sinyalleri kullanabilir.
5. **Dil ayrıdır:** Arayüz dili `gl` değil, `hl` ile kontrol edilir.
6. **Çerez davranışı:** Tarayıcı çerez politikaları ve YouTube değişiklikleri tercihin kalıcılığını etkileyebilir.
7. **Bölgesel sonuç garantisi yoktur:** Seçilen kod her YouTube alanının yalnızca o bölgeye ait içerik göstermesini garanti etmez.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**İstem görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Standart bir YouTube sayfasını yenileyin.
- Başka bir scriptin veya tarayıcı ayarının yerel istemleri engelleyip engellemediğini kontrol edin.

**Ülke kodu reddediliyor**

Desteklenen ülke tablosundaki kodlardan birini aynen kullanın. Mevcut uygulama büyük harfli değer bekler.

**Tercih kalıcı olmuyor**

- YouTube için çerezlere izin verildiğini kontrol edin.
- Tarayıcının çıkışta site verilerini temizlemediğini doğrulayın.
- Yönlendirmeden sonra YouTube `PREF` çerezini inceleyin.

**İçerik hâlâ başka bir ülkeye ait görünüyor**

Script bir tercih ayarlar. YouTube hesap konumu, ağ konumu, izleme geçmişi ve başka sinyaller de kullanabilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Desteklenen ülke listesini istem ve belge arasında eş zamanlı tutun.
- Mevcut `PREF` çerezindeki ilgisiz anahtar/değer kayıtlarını koruyun.
- `gl` değerini `hl` dil tercihinden ayrı tutun.
- YouTube değişikliklerinden sonra çerez alan adı ve gezinme davranışını yeniden kontrol edin.
- Ülke kodları veya kalıcılık davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak kodunu ve meta verileri açıklar. Her bölgenin test edildiği veya YouTube'un tercihi her hesapta aynı şekilde uygulayacağı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İstem, `gl` URL parametresi ve YouTube `PREF` çerezini kullanan ilk belgelenmiş ülke seçici. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Ülke Seçimi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Country_Selector` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js` |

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

- [Userscript kaynak kodu](./efem360-YouTube-Country-Selector.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
