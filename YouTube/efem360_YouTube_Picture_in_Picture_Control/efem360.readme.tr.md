<div align="center">

# ✦ efem360 YouTube Resim İçinde Resim Kontrolü

### YouTube Videolarının PiP Moduna Geçmesini Önleme

**YouTube video öğelerinde Resim İçinde Resim özelliğini devre dışı bırakan ve ilgili oynatıcı kontrolünü gizleyen küçük bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Picture-in-Picture-Control.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Resim İçinde Resim (PiP), videonun tarayıcıda ayrı ve yüzen bir pencerede gösterilmesini sağlar. Bazı kullanıcılar oynatmayı YouTube sayfası içinde tutmayı ve yanlışlıkla ayrı PiP penceresi açılmasını önlemeyi tercih eder.

efem360 YouTube Resim İçinde Resim Kontrolü, sayfada bulunan video öğelerinde PiP özelliğini devre dışı bırakır ve YouTube'un PiP oynatıcı düğmesini gizler.

Script normal video oynatmayı devre dışı bırakmaz veya oynatma kalitesini değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Mevcut video öğelerinde `disablePictureInPicture` özelliğini ayarlar.
- `disablepictureinpicture` niteliğini ekler.
- İlk sayfa yüklemesinden sonra eklenen video öğelerini işler.
- Yeni eklenen öğeleri ve alt öğeleri incelemek için MutationObserver kullanır.
- YouTube oynatıcı PiP düğmesini CSS ile gizler.
- Ayar paneli veya kalıcı tercih gerektirmez.

## Çalışma Şekli

1. Userscript document-idle aşamasından sonra çalışır.
2. Mevcut `video` öğelerini bulur ve PiP özelliğini devre dışı bırakır.
3. Yeni eklenen öğeler için belgeyi gözlemler.
4. Yeni öğe eklendiğinde öğenin kendisini ve içindeki video öğelerini kontrol eder.
5. `.ytp-pip-button` seçicisini gizleyen CSS kuralı ekler.

Uygulama, tarayıcının video öğesi PiP özelliği ve niteliğini YouTube oynatıcı düğme stiliyle birlikte kullanır.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Bir video sayfasını yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Picture-in-Picture-Control.js)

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
- Video öğesi özellikleri ve oynatıcı düğmesinin görünürlüğü yerel olarak değiştirilir.

## Uyumluluk

Script `www.youtube.com` alan adını hedefler. Tarayıcının HTML video öğesi PiP kontrollerini desteklemesine ve YouTube'un mevcut oynatıcı düğmesi sınıfına bağlıdır.

Diğer web siteleri ve eşleşen YouTube sayfası dışındaki yerel tarayıcı PiP kontrolleri hedeflenmez.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Tarayıcı desteği:** PiP davranışı tarayıcı uygulamasına bağlıdır.
2. **YouTube seçici bağımlılığı:** YouTube oynatıcı PiP düğmesini yeniden adlandırabilir veya değiştirebilir.
3. **Dinamik içerik:** Yeni video öğeleri gözlemci tarafından işlenmelidir.
4. **Sayfa kapsamı:** Script tüm tarayıcı medyasını değil, YouTube video öğelerini hedefler.
5. **Ayar yoktur:** Mevcut sürüm sayfa içinde aç/kapat kontrolü sunmaz.
6. **Yerel tarayıcı davranışı:** Script her tarayıcı düzeyindeki PiP giriş yolunu kontrol edeceğini garanti edemez.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**PiP düğmesi hâlâ görünüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube sayfasını yenileyin.
- YouTube'un `.ytp-pip-button` sınıfını değiştirip değiştirmediğini kontrol edin.

**Video hâlâ PiP moduna geçiyor**

- Video öğesinin işlenip işlenmediğini doğrulayın.
- Başka bir eklentinin video öğesinin PiP özelliklerini değiştirip değiştirmediğini kontrol edin.
- Tarayıcıya özgü PiP davranışını inceleyin.

## Geliştirme ve Bakım

Scripti güncellerken:

- Video özelliği ve nitelik işlemlerini eş zamanlı tutun.
- Sonradan eklenen video öğelerinin işlendiğini doğrulayın.
- YouTube oynatıcı güncellemelerinden sonra PiP düğmesi seçicisini yeniden kontrol edin.
- Normal oynatma davranışını değiştirmekten kaçının.
- Tarayıcı API'si veya desteklenen alan adı kapsamı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve uygulamayı açıklar. Her tarayıcı veya işletim sisteminde canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Video öğesinde PiP kapatma, dinamik öğe gözlemi ve oynatıcı düğmesini gizleme özelliklerini içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Resim İçinde Resim Kontrolü` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Picture_in_Picture_Control` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`

Örnek DOM seçicileri: `video`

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

- [Userscript kaynak kodu](./efem360-YouTube-Picture-in-Picture-Control.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
