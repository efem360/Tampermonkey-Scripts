<div align="center">

# ✦ efem360 YouTube Kullanıcı Engelleyici

### Seçili Kanallardan Gelen Video ve Yorumları Gizleme

**Kara listedeki kanalların içeriklerini gizleyen, istisnalar için beyaz liste ve ayrı Shorts filtreleme seçeneği sunan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-User-Blocker.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube, izleyicinin görmek istemediği kanallardan videolar ve yorumlar gösterebilir. Her öğeyi tek tek gizlemek tutarlı bir kanal düzeyinde filtreleme sağlamaz.

efem360 YouTube Kullanıcı Engelleyici kara liste ve beyaz liste kayıtları tutar; bunları eşleşen video kartlarını ve yorumları gizlemek için kullanır. Ayrıca Shorts için ayrı bir gizleme seçeneği sunar.

Script görünür sayfa içeriğini değiştirir. YouTube hesap düzeyinde kanal engellemesi yapmaz, abonelikleri değiştirmez veya kanalın içerik yüklemesini engellemez.



## Arşiv Kaynak Kopyası ve Harici Polyfill

Bu dizin, Kullanıcı Engelleyici userscript'inin YouTube ControlPanel kaynak koleksiyonundaki gelen kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür.

Bu kopya `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js` adresinde bulunan harici bir `@require` bağımlılığı tanımlar. Userscript yöneticisi script yüklenirken bu uyumluluk kütüphanesini indirip çalıştırır. Kütüphane bu depoya gömülü değildir ve efem360 dışında sürdürülür. Scripti etkinleştirmeden önce bağımlılığı ve kaynak kodunu inceleyin.

Kaynak ayrıca API kullanılabilir ve varsayılan politika yoksa geçişe izin veren bir Trusted Types varsayılan politikası oluşturur. Bu uyumluluk davranışı sayfanın Trusted Types koruma düzeyini etkileyebilir; kara liste/beyaz liste özellik mantığından ayrı değerlendirilmelidir.

<a id="guide-features"></a>

## Temel Özellikler

- Kanal/kullanıcı kara listesi tutar.
- İstisnalar için beyaz liste tutar.
- Kara listedeki kanallardan gelen video kartlarını gizler.
- Kara listedeki kanalların yazdığı yorumları gizler.
- Shorts için ayrı gizleme seçeneği sunar.
- Liste ve seçenek verilerini userscript yöneticisi depolamasında saklar.
- Dinamik olarak eklenen YouTube içeriklerini gözlemler.
- Desteklenen depolama ve bildirim API'leri için GM uyumluluk sarmalayıcısı kullanır.
- Gömülü oynatıcıları ve canlı sohbet sayfalarını hariç tutar.

## Kara Liste ve Beyaz Liste

### Kara Liste

Kara listeye eklenen kanallar veya kullanıcılar engellenecek içerik kaynakları olarak değerlendirilir. İlgili kanal/yazar bilgisi mevcut olduğunda eşleşen videolar ve yorumlar gizlenir.

### Beyaz Liste

Beyaz liste istisnalar sağlar. Beyaz listeye eklenen bir kanal, kara liste kaydı eşleşse bile görünür kalacak şekilde değerlendirilir.

İki listenin kesin önceliği mevcut kaynak uygulamasına bağlıdır. Yönetim sırasında listeleri ayrı tutun.

## Shorts Filtreleme

Script Shorts için ayrı bir gizleme seçeneği içerir.

Bu seçenek kanal kara listesi eşleştirmesinden bağımsızdır. Kullanıcı Shorts görünürlüğünü kanalın kara listesinde olup olmamasından ayrı yönetebilir.

## Eşleştirme ve Dinamik İçerik

Script YouTube sayfa öğelerinden alınabilen kanal/yazar bilgilerini saklanan liste kayıtlarıyla karşılaştırır.

YouTube içeriği dinamik olarak yükler ve değiştirir. Script kaydırma ve gezinme sırasında filtrelemeyi sürdürebilmek için sayfa değişikliklerini gözlemler ve sonradan eklenen öğeleri işler.

Eşleştirme geçerli renderer'ın sunduğu kanal bilgisine bağlıdır. Kullanılabilir yazar verisi bulunmayan kart veya yorum sınıflandırılamayabilir.

## Depolama ve GM API Uyumluluğu

Userscript, değer depolama ve bildirim için hem eski hem modern GM tarzı API'leri tanımlar.

Kaynak kodu gerektiğinde eski fonksiyonları modern `GM` nesnesine eşleyen dahili bir uyumluluk sarmalayıcısı içerir.

Listeler ve seçenekler userscript yöneticisi depolamasında tutulur. efem360 bulut veritabanında saklanmaz.

## Kurulum ve Yapılandırma

1. Tanımlı GM depolama ve bildirim API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u açın.
5. Kanalları kara veya beyaz listeye eklemek için script menüsünü/arayüzünü kullanın.
6. Shorts filtrelemesini ayrıca yapılandırın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-User-Blocker.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Hariç tutulanlar | YouTube gömülü oynatıcıları ve canlı sohbet sayfaları |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-end` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_notification`, `GM.getValue`, `GM.setValue`, `GM.notification` |
| Harici bağımlılık | `@require` ile Greasemonkey GM4 polyfill |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

## Gizlilik ve Veri İşleme

- Kara ve beyaz liste kayıtları userscript yöneticisi üzerinden saklanır.
- Script projeye ait liste senkronizasyon servisi tanımlamaz.
- Kanal listelerini efem360 sunucusuna göndermez.
- Harici kanal sorgulama API'si tanımlamaz.
- Filtreleme YouTube'un görüntülediği bilgiler üzerinden yerel olarak yapılır.

Listeler kişisel içerik tercihlerini açığa çıkarabilir. Özellikle paylaşılan tarayıcı profillerinde userscript yöneticisi profilini koruyun.

## Trusted Types ve Uyumluluk

Kaynak, yukarıda belirtilen koşullarda geçişe izin veren Trusted Types varsayılan politikası oluşturur. Sıkı Trusted Types korumasına dayanan ortamlarda bu davranış ayrıca incelenmelidir.

## Uyumluluk

Script `www.youtube.com` alan adını hedefler ve gömülü oynatıcı ile canlı sohbet sayfalarını hariç tutar.

YouTube'un mevcut video kartı, yorum yazarı ve Shorts renderer yapılarına bağlıdır. DOM seçicilerindeki veya yazar meta verilerindeki değişiklikler filtrelemeyi etkileyebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Kanal verisi gereklidir:** Eşleştirme kullanılabilir kanal veya yazar bilgisine bağlıdır.
2. **DOM bağımlılığı:** YouTube video kartı, yorum veya Shorts yapılarını değiştirebilir.
3. **Yalnızca görsel filtreleme:** Öğeyi gizlemek hesap düzeyinde kanal engellemesi değildir.
4. **Beyaz liste önceliği:** İstisnaların işlenmesi mevcut kaynak eşleştirme sırasına bağlıdır.
5. **Shorts ayrıdır:** Shorts filtreleme kanal kara listesinden ayrı bir seçenektir.
6. **Sunucu senkronizasyonu yoktur:** Mevcut uygulama listeleri userscript yöneticisinde saklar.
7. **Hariç tutulan bağlamlar:** Gömülü oynatıcı ve canlı sohbet sayfaları hedeflenmez.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Kara listedeki kanal görünmeye devam ediyor**

- Kanalın kara listede olduğunu doğrulayın.
- Sayfanın kanal kimliği veya tanınabilir yazar bilgisi sunduğunu kontrol edin.
- Listeyi değiştirdikten sonra YouTube'u yenileyin.

**Beyaz listedeki kanal gizleniyor**

Beyaz liste kaydının geçerli sayfanın kullandığı kanal kimliğiyle eşleştiğini kontrol edin. Aynı kanal iki listede de bulunuyorsa kaynak kodundaki liste önceliğini inceleyin.

**Yorumlar filtrelenmiyor**

Yorum renderer'ı yazar bilgisini video kartlarından farklı sunuyor olabilir. YouTube işaretleme değişiklikleri seçici güncellemesi gerektirebilir.

**Shorts görünmeye devam ediyor**

Ayrı Shorts seçeneğini kontrol edin. Bir kanalı kara listeye eklemek ile Shorts filtrelemesini etkinleştirmek farklı kontrollerdir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Kara ve beyaz liste veri yapılarını ayrı tutun.
- Amaçlanan istisna önceliğini koruyun.
- Video kartı, yorum ve Shorts filtrelemesini ayrı test edin.
- Eski/modern GM API uyumluluk sarmalayıcısını desteklenen yöneticilerle uyumlu tutun.
- Gömülü sayfa ve canlı sohbet hariç tutmalarını yeniden kontrol edin.
- Liste eşleştirmesi, depolama veya filtreleme davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen davranışı açıklar. Her YouTube renderer'ında, kanal kimliği biçiminde veya userscript yöneticisinde canlı doğrulama yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | İlk belgelenmiş kara liste, beyaz liste, yorum/video filtreleme ve ayrı Shorts seçeneği. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Kullanıcı Engelleyici` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Çalıştırma aşaması | `document-end` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_notification`<br>`GM.getValue`<br>`GM.setValue`<br>`GM.notification` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js` |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-User-Blocker/efem360-YouTube-User-Blocker.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `setInterval`, `setTimeout`, `GM storage APIs`, `Trusted Types`

Kaynakta tanımlanan örnek DOM seçicileri: `.byu-add`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `byuver`, `sep`, `timer`, `hidecomments`, `enablepause`, `enableadd`, `hideshorts`, `videoowner`, `savedblocks`, `savedwhites`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Yüklenen harici bağımlılıklar: `https://greasemonkey.github.io/gm4-polyfill/gm4-polyfill.js`.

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

- [Userscript kaynak kodu](./efem360-YouTube-User-Blocker.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
