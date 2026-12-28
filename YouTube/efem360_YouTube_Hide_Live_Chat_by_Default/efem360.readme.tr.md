<div align="center">

# ✦ efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle

### Canlı Yayınları Sohbet Kapalı Başlatma

**Desteklenen YouTube canlı yayın sayfalarında sohbet panelini otomatik kapatan ve tek sayfa gezinmesi sırasında bu tercihi yeniden uygulayan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Canlı sohbet paneli, canlı yayın açıldığında YouTube izleme sayfasının önemli bir bölümünü kaplayabilir. Bu userscript, desteklenen canlı yayın sayfalarını sohbet kapalı başlatmayı ve YouTube tam sayfa yenilemesi olmadan başka sayfaya geçtiğinde gizli durumu yeniden uygulamayı amaçlar.

Yalnızca sayfa düzenini değiştirir. Canlı sohbeti devre dışı bırakmaz, sohbet mesajlarını engellemez, hesap ayarlarını değiştirmez ve kullanıcının YouTube'un kendi kontrolleriyle paneli yeniden açmasını önlemez.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen YouTube canlı sohbet bileşenlerini algılar.
- Sohbet panelini varsayılan olarak kapatır.
- YouTube sayfayı güncellediğinde sohbet bileşenini yeniden kontrol eder.
- Desteklenen tek sayfa gezinmesinde hedeflenen kapalı durumu korur.
- Kullanıcının YouTube'un yerel arayüzüyle sohbeti yeniden açmasına izin verir.
- Sohbet başlatmasını yakalamak için erken çalışır.
- Gömülü oynatıcı sayfalarını hariç tutar.

## Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. İlgili canlı sohbet bileşenini bekler veya gözlemler.
3. Desteklenen sohbet alanı kullanılabilir olduğunda kapalı/gizli durumu uygular.
4. YouTube yeni bir sohbet bileşeni oluşturduğunda durumun yeniden uygulanabilmesi için sayfa değişikliklerini izler.
5. Kullanıcı YouTube'un kendi arayüzüyle sohbeti yeniden açabilir.

Script sohbet hizmetini kaldırmaz ve sohbet mesajı ağ isteklerini yakalamaz.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Bir canlı yayın izleme sayfası açın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Hide-Live-Chat-by-Default.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Hariç tutulan sayfa | `https://www.youtube.com/embed/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

## Gizlilik ve Veri İşleme

- Script hesap veya sohbet bilgisi toplamaz.
- Mesajları veya sohbet içeriğini projeye ait sunucuya göndermez.
- Harici API çağırmaz.
- Sohbet geçmişi veya kullanıcı tercihi saklamaz.
- Tarayıcıda sohbet arayüzünün görünürlük durumunu değiştirir.

YouTube canlı sohbet hizmetini işletmeye ve mesajları normal şekilde işlemeye devam eder.

## Uyumluluk

Userscript standart YouTube web alan adını hedefler ve gömülü oynatıcı sayfalarını hariç tutar.

YouTube'un canlı sohbet bileşenine, mevcut kapatma kontrollerine ve gezinme yaşam döngüsüne bağlıdır. Bu bileşenlerdeki değişiklikler otomatik kapatmayı etkileyebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Canlı yayın bağlamı:** Özellik YouTube canlı sohbeti içeren sayfalar için tasarlanmıştır.
2. **Gömülü sayfa hariçtir:** Gömülü oynatıcı sayfaları kapsama alınmaz.
3. **DOM bağımlılığı:** YouTube sohbet bileşenini veya kontrol etiketlerini değiştirebilir.
4. **Yalnızca görünürlük:** Script sohbet hizmetini kapatmaz veya mesajların gelmesini engellemez.
5. **Kullanıcı müdahalesi:** Kullanıcı YouTube'un yerel kontrolüyle paneli yeniden açabilir.
6. **Kalıcı ayar yoktur:** Mevcut sürüm kayıtlı aç/kapat tercihi sunmaz.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Sohbet açık kalıyor**

- Userscript'in etkin olduğunu doğrulayın.
- Canlı yayın sayfasını yenileyin.
- Sayfada beklenen canlı sohbet bileşeninin bulunduğunu kontrol edin.
- YouTube'un sohbet kapatma kontrolünü değiştirip değiştirmediğini inceleyin.

**Sohbet kapanıp tekrar açılıyor**

YouTube gezinme veya oynatıcı başlatma sonrasında sohbet bileşenini yeniden oluşturuyor olabilir. Scriptin yeni bileşeni tanıyıp kapalı durumu tekrar uygulaması gerekir.

**Sohbet yeniden açılamıyor**

YouTube'un yerel sohbet kontrolünü kullanın. Kontrol kullanılamıyorsa userscript'i geçici olarak devre dışı bırakıp sayfayı yenileyin.

## Geliştirme ve Bakım

Scripti güncellerken:

- Destek bilinçli olarak eklenmedikçe gömülü sayfa hariç tutmasını koruyun.
- YouTube arayüzü değiştiğinde canlı sohbet bileşenini ve kapatma kontrolünü yeniden inceleyin.
- Scriptin sohbet isteklerini engellemek yerine görünürlüğü değiştirdiğinden emin olun.
- Tek sayfa gezinmesinde durumun yeniden uygulanmasını test edin.
- Sayfa kapsamı veya durum davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve tanımlanan davranışı açıklar. Her canlı yayın düzeninde, tarayıcıda veya YouTube hesabında canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Varsayılan canlı sohbet kapatma ve gezinme sırasında durumu yeniden uygulama özelliğini içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | `https://www.youtube.com/embed/*` |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js` |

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

- [Userscript kaynak kodu](./efem360-YouTube-Hide-Live-Chat-by-Default.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
