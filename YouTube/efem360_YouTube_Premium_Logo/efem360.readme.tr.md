<div align="center">

# ✦ efem360 YouTube Premium Logo

### Premium Tarzı Logo Görünümü Uygulama

**Oturum açmış kullanıcılar için standart YouTube logo çizimini Premium tarzı SVG görünümüyle değiştiren görsel userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Premium-Logo.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube logosu standart ve Premium markalama biçimlerinde farklı görsel tasarımlar kullanır. Bu userscript, sayfa kullanıcının oturum açtığını gösterdiğinde logo çizimini Premium tarzı görünümle değiştirir.

Bu yalnızca görsel bir değişikliktir. YouTube Premium aboneliği sağlamaz, reklamları kaldırmaz, Premium oynatma özelliklerinin kilidini açmaz ve hesap haklarını değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Logo gözlemcisini başlatmadan önce YouTube sayfa yükleme olayını bekler.
- Mevcut YouTube logo SVG öğesini bulur.
- Görünür hesap/oturum durumunu kontrol eder.
- Oturum açmış kullanıcılar için logo SVG çizimini değiştirir.
- Sayfada oturum açma bağlantısı varsa Premium tarzı logoyu uygulamaz.
- YouTube tarafından yeniden oluşturulan logo öğelerini MutationObserver ile takip eder.
- Ayar paneli veya kalıcı depolama gerektirmez.

## Oturum Açma Durumunun İşlenmesi

Script, değişikliği uygulamadan önce sayfanın hesap/avatar durumunu kontrol eder.

Oturum açma bağlantısı algılanırsa logo değişikliğini atlar. Böylece oturum kapalı görünen sayfaya Premium tarzı logo uygulanması önlenir.

Algılama, YouTube'un mevcut hesap ve logo işaretlemesine bağlıdır.

## Çalışma Şekli

1. Userscript YouTube sayfasında çalışır.
2. Window load olayını bekler.
3. Logo SVG öğesini bulur.
4. Sayfanın oturum açılmış görünüp görünmediğini kontrol eder.
5. Oturum koşulu sağlanırsa ilgili SVG çizimini değiştirir.
6. MutationObserver, YouTube'un yeniden oluşturduğu logo öğelerini izler ve gerektiğinde görsel değişikliği tekrar uygular.

Script sayfanın logo işaretlemesini değiştirir; hesap veya abonelik verisini değiştirmez.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Oturum açıkken YouTube'u yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Premium-Logo.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

## Trusted Types Notu

Mevcut kaynak kodu, tarayıcı ilgili API'yi sunduğunda ve varsayılan politika bulunmadığında geçişe izin veren bir Trusted Types varsayılan politikası oluşturur.

Bu, kaynakta bulunan bir uyumluluk önlemidir; Premium logo özelliğinin gereği değildir. Geçişe izin veren bir politika sayfanın Trusted Types koruma düzeyini etkileyebilir. Sıkı Trusted Types korumasına dayanan ortamlarda bu davranışı etkinleştirmeden önce inceleyin.

## Gizlilik ve Veri İşleme

- Hesap kimlik bilgileri toplanmaz.
- Harici servisle iletişim kurulmaz.
- Ağ isteği başlatılmaz.
- Hesap veya abonelik ayarı değiştirilmez.
- Script görsel logo değişikliğini uygulamak için sayfa durumunu okur.

## Uyumluluk

Script `www.youtube.com` alan adını hedefler ve mevcut logo SVG'sine, hesap/avatar göstergelerine ve oturum açma bağlantısı yapısına bağlıdır.

YouTube logo renderer'ını veya hesap kontrollerini değiştirebilir. Bu değişiklikler logo dönüşümünün uygulanmasını engelleyebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Yalnızca görsel:** Premium erişimi sağlamaz.
2. **Oturum koşulu:** Oturum açma bağlantısı algılandığında değişiklik atlanır.
3. **Seçici bağımlılığı:** Logo ve hesap seçicileri değişebilir.
4. **Abonelik kontrolü yoktur:** Script oturum açılmış hesabın gerçekten Premium sahibi olup olmadığını doğrulamaz.
5. **Trusted Types davranışı:** Geçiş politikası korumayı zayıflatabilir ve incelenmelidir.
6. **Yapılandırma yoktur:** Mevcut sürüm ayar paneli sunmaz.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Logo değişmiyor**

- Userscript'in etkin olduğunu doğrulayın.
- Oturum açıkken YouTube'u yenileyin.
- Geçerli sayfanın beklenen logo SVG'sini ve hesap durumunu sunduğunu kontrol edin.
- YouTube'un logo işaretlemesini değiştirip değiştirmediğini inceleyin.

**Oturum kapalıyken logo değişiyor**

Oturum durumu seçicisini ve geçerli sayfanın hesap kontrollerini inceleyin. Oturum açma bağlantısı bulunduğunda değişikliğin atlanması amaçlanır.

**Logo tekrar eski hâline dönüyor**

YouTube logo öğesini yeniden oluşturmuş olabilir. Gözlemcinin değişikliği algılaması gerekir; işaretleme değişmişse seçicinin güncellenmesi gerekebilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Görsel markalama değişikliğini gerçek Premium işlevlerinden ayrı tutun.
- Oturum açık/kapalı algılamasını yeniden kontrol edin.
- SVG değişimini YouTube'un güncel logo renderer'ında doğrulayın.
- Trusted Types politikasını logo mantığından ayrı inceleyin.
- Yalnızca görsel özellik için hesap veya ağ izni eklemeyin.
- Logo çizimi veya algılama davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan uygulamayı açıklar. Her YouTube hesap durumu veya sayfa düzeninde canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Oturum açılmış YouTube sayfaları için ilk belgelenmiş Premium tarzı logo değişimi. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Kaynakta Simple YouTube Age Restriction Bypass projesine atfedilen bir Trusted Types uyumluluk kodu bulunur. Geçerli bildirimler için kaynak dosyayı ve depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Premium Logo` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Premium_Logo` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setTimeout`, `trustedTypes`

Örnek DOM seçicileri: `svg`, `ytd-logo`, `ytd-logo > yt-icon > span > div`, `#avatar-btn`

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

- [Userscript kaynak kodu](./efem360-YouTube-Premium-Logo.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
