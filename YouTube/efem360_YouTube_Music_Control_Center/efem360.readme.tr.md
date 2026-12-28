<div align="center">

# ✦ efem360 YouTube Music Kontrol Merkezi

### Oynatma, Ses, Tema ve Yerel Ses Önbelleği İçin Yüzen Panel

**YouTube Music için oynatma seçeneklerini, temaları, otomatik duraklatma engelini, reklam atlamayı, beş bantlı ekolayzırı, tekli tekrarı ve yerel Opus önbelleğini tek bir yüzen panelde toplayan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube%20Music-FF0000?style=for-the-badge&logo=youtubemusic&logoColor=white)](https://music.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Music-Control-Center.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube Music; oynatma, tekrar, ses ve görünüm kontrollerini arayüzün farklı alanlarına dağıtır. Çok bantlı ekolayzır veya yerel ses önbelleği gibi ek davranışlar ise tek bir kontrol alanında sunulmaz.

efem360 YouTube Music Kontrol Merkezi bu seçenekleri tek yerde toplayan yüzen bir panel ekler. Mevcut kaynak; tema seçimi, otomatik duraklatma engeli, reklam atlama, beş bantlı ekolayzır, tekli tekrar ve Opus/IndexedDB önbelleği içerir.

Bu userscript tarayıcı tarafındaki YouTube Music deneyimini değiştirir. YouTube Music hesap, abonelik veya yayın hizmetinin yerini almaz.

<a id="guide-features"></a>

## Temel Özellikler

- YouTube Music üzerinde yüzen kontrol paneli.
- Birden fazla görsel tema seçeneği.
- Otomatik duraklatmayı önleme davranışı.
- Desteklenen oynatıcı durumları için reklam atlama mantığı.
- Beş bantlı ses ekolayzırı.
- Kesintisiz tek parça tekrarı.
- IndexedDB üzerinden Opus ses verisi önbellekleme.
- localStorage üzerinden kalıcı ayarlar.
- YouTube Music'in dinamik arayüzü için sayfa/oynatıcı gözlemi.
- SPA gezinmesinde yinelenen başlatmayı önleyen çalışma zamanı koruması.

## Kontrol Paneli Alanları

### Temalar

Panel, YouTube Music arayüzü için tema seçenekleri sunar. Seçilen tema sayfa stilleri üzerinden uygulanır.

Temaların kullanılabilirliği ve kesin görünümü mevcut stil sayfasına ve YouTube Music DOM yapısına bağlıdır.

### Otomatik Duraklatma Engeli

Script, desteklenen otomatik duraklatma davranışını önlemeyi amaçlayan mantık içerir.

Bu davranış geçerli oynatıcı yaşam döngüsüne ve YouTube Music'in iç durumuna bağlıdır. Her hesap, tarayıcı veya ağ koşulunda kesintisiz oynatma garantisi vermez.

### Reklam Atlama

Kaynak kodu desteklenen reklam oynatma durumlarını atlamaya yönelik mantık içerir.

Bu bir ağ katmanı reklam engelleyicisi değildir. Mevcut kaynak kodunun tanıdığı oynatıcı davranışına göre çalışır ve YouTube Music reklam/oynatıcı uygulamasını değiştirirse çalışmayabilir.

### Beş Bantlı Ekolayzır

Panel ses ayarı için beş bantlı ekolayzır sunar.

Ekolayzır sayfanın erişebildiği oynatma ses yolu üzerinde çalışır. Ses işleme desteği ve sonuçları tarayıcıya ve YouTube Music oynatıcı değişikliklerine göre farklılaşabilir.

### Tekli Tekrar

Tekli tekrar özelliği, geçerli parça sona erdiğinde sonraki parçaya geçmek yerine aynı parçanın yeniden çalmasını amaçlar.

Mevcut parça/oynatıcı durumuna ve sitenin oynatma olaylarına bağlıdır.

### Opus / IndexedDB Önbelleği

Kaynak kodu IndexedDB kullanarak Opus ses parçalarını yerel olarak önbelleğe alır.

Önbellek tarayıcının yerel site depolama alanında tutulur. Disk alanı tüketebilir ve tarayıcı site verisi temizliğiyle silinebilir. Bulut yedeği değildir ve cihazlar arasında eşitlenmez.

## Ayarlar ve Kalıcılık

Script yapılandırmayı `ytm-pro4-` önekiyle başlayan anahtarlar kullanarak tarayıcı localStorage alanında saklar.

Ayar türüne göre boolean, sayısal değerler ve serileştirilmiş nesneler saklanabilir.

Opus önbelleği yapılandırma depolamasından ayrıdır ve IndexedDB kullanır.

YouTube Music için localStorage veya IndexedDB verilerinin temizlenmesi tercihleri sıfırlayabilir veya önbelleğe alınmış ses verilerini kaldırabilir.

## Çalışma Zamanı ve Yinelenen Başlatma Koruması

Userscript `document-start` zamanında çalışır ve sayfa bağlamına enjekte edilir.

YouTube Music tek sayfa uygulamasıdır; gezinme sırasında userscript kodunu yeniden değerlendirebilir veya arayüzü yeniden oluşturabilir. Kaynak kodu aynı sayfa bağlamında panelin ve dinleyicilerin yinelenen başlatılmasını önlemek için `window` üzerinde çalışma zamanı anahtarı tanımlar.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube Music'i açın.
5. Yüzen kontrol panelini açıp mevcut özellikleri yapılandırın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Music-Control-Center.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://music.youtube.com/*` |
| Userscript sürümü | `1.0.0` |
| Dahili çalışma etiketi | `YTM Pro v7.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Enjeksiyon bağlamı | Sayfa |
| Yapılandırma depolaması | `localStorage` |
| Ses önbelleği | IndexedDB |
| Lisans | GPL-3.0 |

Mevcut meta verilerde GM API izni tanımlanmamıştır. Tarayıcı sayfa API'leri ve yerel depolama mekanizmaları kullanılır.

## Gizlilik ve Veri İşleme

- Tercihler YouTube Music'in yerel tarayıcı depolamasında tutulur.
- Opus ses parçaları yerel IndexedDB alanında önbelleğe alınır.
- Kaynak kodu efem360 bulut hesabı veya uzak önbellek tanımlamaz.
- Önbellek tarayıcı profiline özeldir ve otomatik olarak eşitlenmez.
- Script YouTube Music sayfası ve oynatma hattı üzerinde çalışır.

Userscript YouTube Music'in kendi yayın ve reklam davranışlarıyla etkileşime girer. YouTube'un kendi ağ istekleri ve veri işleme faaliyetleri YouTube/Google politikalarına tabidir.

## Uyumluluk

Script yalnızca `music.youtube.com` alan adını hedefler.

YouTube Music'in mevcut oynatıcı iç yapılarına, ses hattına, reklam durumlarına, DOM yapısına, localStorage ve IndexedDB davranışına bağlıdır.

Oynatıcı iç yapısındaki değişiklikler ekolayzır, Opus önbelleği, reklam atlama ve otomatik duraklatma engeli özelliklerini birbirinden bağımsız etkileyebilir.

## Depolama ve Performans

Opus önbelleği, saklanan ses verisi miktarına göre önemli miktarda yerel disk alanı tüketebilir.

IndexedDB depolama sınırları tarayıcıya ve kullanılabilir disk alanına göre değişir. Depolama baskısı altında tarayıcı site verilerini temizleyebilir veya kullanıcı site verilerini sildiğinde önbellek kaldırılır.

Ekolayzır üzerinden ses işleme de ek CPU kaynağı kullanabilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Platforma özeldir:** Script standart YouTube izleme sayfası için değil, YouTube Music içindir.
2. **İç API bağımlılığı:** Oynatıcı ve ses davranışı önceden haber verilmeksizin değişebilir.
3. **Reklam davranışı:** Reklam atlama mantığı evrensel ağ katmanı reklam engelleyicisi değildir.
4. **Oynatma sürekliliği:** Otomatik duraklatma engeli kesintisiz oynatma garantisi vermez.
5. **Ses önbelleği boyutu:** IndexedDB önbelleği yerel depolama alanı tüketir.
6. **Tarayıcı farklılığı:** Ses işleme ve depolama davranışı tarayıcılar arasında değişir.
7. **Yerel kalıcılık:** Ayarlar ve önbellek cihazlar arasında otomatik eşitlenmez.
8. **Hizmet garantisi yoktur:** YouTube Music scriptin dayandığı uygulama yollarını değiştirebilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Panel görünmüyor**

- Userscript'in `music.youtube.com` üzerinde etkin olduğunu doğrulayın.
- Sayfayı yenileyin.
- Tarayıcı konsolunda başlatma hatalarını kontrol edin.
- Scriptin başka bir sürümünün zaten panel eklemediğini doğrulayın.

**Ekolayzırın duyulabilir etkisi yok**

- Geçerli oynatıcının ses yolunun script tarafından kullanılabildiğini doğrulayın.
- Tarayıcı ses izinlerini ve çıkış ayarlarını kontrol edin.
- Başka bir parça deneyin.
- YouTube Music'in ses hattını değiştirip değiştirmediğini değerlendirin.

**Önbellek kullanılmıyor**

- Site için IndexedDB'nin kullanılabilir olduğunu kontrol edin.
- Tarayıcı depolama kısıtlamalarını inceleyin.
- YouTube Music site verilerini temizlemenin yerel önbelleği sildiğini unutmayın.

**YouTube Music güncellemesinden sonra özellik çalışmıyor**

Oynatıcı iç yapıları ve DOM farklı zamanlarda değişebilir. İlgisiz panel bileşenlerini değiştirmeden önce etkilenen özelliği belirleyin.

## Geliştirme ve Bakım

Scripti güncellerken:

- Panel ayarlarıyla localStorage anahtarlarını eş zamanlı tutun.
- Opus önbelleğini tercih depolamasından ayrı tutun.
- IndexedDB temizleme ve depolama büyümesi davranışını gözden geçirin.
- YouTube Music güncellemelerinden sonra ses işleme ve oynatıcı kancalarını yeniden kontrol edin.
- Reklam atlamayı evrensel reklam engelleme olarak tanımlamayın.
- Yinelenen başlatmayı önleyen çalışma zamanı korumasını koruyun.
- Panel bölümleri, depolama anahtarları veya oynatma özellikleri değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen özellikleri açıklar. Her tema, ekolayzır bandı, reklam durumu, tarayıcı veya ses önbelleği senaryosunun canlı test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Mevcut userscript meta veri sürümü. Kaynak çalışma zamanı dahili derleme etiketini YTM Pro v7.0 olarak tanımlar. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından deponun GPL-3.0 lisansı kapsamında geliştirilmiştir. Dağıtım koşulları için kök lisans dosyasını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Music Kontrol Merkezi` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://music.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | `page` |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Music_Control_Center` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `XMLHttpRequest`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `localStorage/sessionStorage`, `indexedDB`

Örnek DOM seçicileri: `ytmusic-player-bar`, `ytmusic-player-bar ytmusic-repeat-button-renderer`, `ytmusic-repeat-button-renderer`, `video`, `#player`, `#movie_player`, `ytmusic-you-there-renderer`, `yt-button-shape button, tp-yt-paper-button, button`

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

- [Userscript kaynak kodu](./efem360-YouTube-Music-Control-Center.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
