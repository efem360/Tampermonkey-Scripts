<div align="center">

# ✦ efem360 YouTube Gelişmiş Kontrol Paneli

### Bağımsız YouTube Arayüz ve Oynatma Eklentilerinden Oluşan Geniş Koleksiyon

**Yorumlar, açıklamalar, gezinme, küçük resimler, oynatıcı, oynatma listeleri ve sayfa düzeni için yaklaşık 80 özellik eklentisini yapılandırılabilir panelde toplayan bağımsız userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Advanced-Control-Panel.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

efem360 YouTube Gelişmiş Kontrol Paneli, çok sayıda YouTube arayüz ve oynatma düzenlemesini yapılandırılabilir eklenti panelinde bir araya getiren bağımsız bir userscript'tir.

Kaynak kodu geniş bir eklenti koleksiyonu kaydeder. Her eklentinin kendi kimliği, başlığı, sayfa kapsamı ve çalışma mantığı bulunur. Kullanıcı her özelliği ayrı script olarak kurmak yerine kullanılabilir seçenekleri panelden yapılandırabilir.

Bu, efem360 meta verileriyle sürdürülen, üçüncü taraf kökenli kapsamlı bir eklenti koleksiyonudur. Ayrı efem360 YouTube Kontrol Merkezi / Master Hub projesiyle aynı proje veya kod tabanı değildir.

## Özellik Grupları

Mevcut kaynak yaklaşık 80 eklenti girdisi içerir. Başlıca gruplar şunlardır:

### Yorumlar ve Açıklama

- Yorumları etkileşime göre sıralama.
- Yorumları veya açıklamaları açılır pencere/modal içinde gösterme.
- Yorumları genişletme veya daraltma.
- Avatar biçimini değiştirme.
- Yorumları veya seçili meta verileri gizleme.
- Açıklamaları genişletme.
- Zaman damgasına tıklayınca sayfanın en üste kaymasını önleme.
- YouTube API istekleriyle yorum dizilerini ve yanıtları alma.

Yorum getirme özelliği kişisel YouTube Data API anahtarı kullanabilir. Kaynak, kişisel anahtar olmadan yapılan isteklerin 500 yorum sınırına tabi olduğunu belirtir.

### Kanal ve Gezinme

- Seçili yönlendirme bağlantılarını temizleme veya kontrol etme.
- Kanal video sayısını gösterme.
- Video yayın tarihini biçimlendirme.
- Varsayılan kanal sekmesini değiştirme.
- Kanal RSS bağlantısı ekleme.
- Ana sayfayı aboneliklere yönlendirme.
- Gezinme panelini daraltma.
- Seçili gömülü videoları açılır pencerede açma.
- Seçili sayfa alanlarını yan sütuna taşıma.

### Arama ve Küçük Resim Kontrolleri

- Arama filtreleri.
- Başlığa göre küçük resim engelleme.
- Seçili küçük resimleri veya sayfaları gizleme.
- İzlenen küçük resimleri işaretleme.
- Küçük resim başlıklarının büyük/küçük harf biçimini normalleştirme.
- Küçük resim ızgara sayısını kontrol etme.
- Üzerine gelindiğinde küçük resim önizleme oynatımını durdurma.
- Seçili kanal ve içerikleri filtreleme.

### Oynatıcı ve Oynatma

- Oynatıcı düzenini ve en-boy oranını ayarlama.
- Oynatıcı kısayollarını etkin tutma.
- Zamana veya bölüme atlama.
- İlerleme çubuğu görünümünü değiştirme.
- Seçili oynatıcı kontrollerini gizleme.
- Döngü/tekrar kontrolleri ekleme.
- Kalan süre veya canlı yayın süresini gösterme.
- Ses seviyesini ve oynatma hızını ayarlama.
- Oynatma konumunu hatırlama.
- Video kalitesi belirleme.
- Kaydırma sırasında oynatıcıyı sabitleme.
- Sekme değiştirildiğinde oynatmayı duraklatma.
- Sinema modu ve tam ekran kaydırmasını kontrol etme.
- Altyazı görünümünü düzenleme.

### Oynatma Listesi ve İlgili İçerik

- Oynatma listesini daraltma.
- Oynatma listesi uzunluğunu artırma.
- Otomatik oynatma kontrolleri ekleme.
- Oynatma listesini ters sıraya çevirme.
- Oynatma listesi süresini gösterme.
- İlgili videolar bölümünü daraltma.

### Ek Entegrasyonlar

- Return YouTube Dislike gösterimi.
- SponsorBlock entegrasyonu.
- Transkript erişimi.
- Bölgesel kullanılabilirlik/erişim yardımcıları.
- Seçili içerik uyarısı işleme.

Kullanılabilirlik ve davranış eklentiye ve geçerli YouTube sayfa türüne göre değişir. Kaynaktaki eklenti tanımları esas alınmalıdır.

## Eklenti Mimarisi

Her eklenti kimlik, başlık, açıklama, desteklenen sayfa bağlamı ve çalışma fonksiyonuyla kaydedilir.

Panel eklenti tanımlarını ve kullanıcı ayarlarını okur; ardından seçilen eklentilerin mantığını desteklenen sayfalarda başlatır.

Script YouTube'un dinamik sayfa yaşam döngüsünü ve MutationObserver tabanlı yardımcı katmanı kullanarak sayfa geçişlerini ve yeni kullanılabilir öğeleri algılar.

## API Anahtarları ve Harici Kaynaklar

Bazı özellikler YouTube API istekleri kullanır. Yorum sıralama/modal özelliği panel üzerinden yapılandırılan kişisel YouTube Data API anahtarı kullanabilir.

Userscript ayrıca `raingart.github.io/options.html` adresindeki harici seçenek sayfasıyla eşleşir ve kaynak, sekme açma ve bildirim API'leri tanımlar. Scripti etkinleştirmeden önce mevcut kaynak kodunu ve uzak kaynak işleme davranışını inceleyin.

Özel API anahtarını herkese açık issue, depo commit'i veya ekran görüntüsünde paylaşmayın.

## Desteklenen Userscript Yöneticileri

Kaynak kodu yönetici uyumluluğunu açıkça kontrol eder:

| Yönetici | Kaynak davranışı |
|---|---|
| Tampermonkey | Destekleniyor |
| Violentmonkey | Destekleniyor |
| ScriptCat | Destekleniyor |
| OrangeMonkey | Destekleniyor |
| FireMonkey | Eksik destek uyarısı |
| Greasemonkey | Desteklenmiyor |
| Stay | Test edilmemiş |
| Doğrudan Chromium çalıştırma | Desteklenmiyor |

Kaynak, userscript yöneticisi API'leri ve MutationObserver desteği gerektirir. Yer işareti betiği veya bağımsız tarayıcı eklentisi değildir.

<a id="guide-installation"></a>

## Kurulum

1. Desteklenen userscript yöneticilerinden birini kurun.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Yönetici uyumluluğunu ve izinleri inceleyin.
5. YouTube'u açıp eklentileri kontrol panelinden yapılandırın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Advanced-Control-Panel.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü/mobil, YouTube no-cookie embed, YouTube API embed ve yapılandırılmış harici seçenek sayfası |
| Hariç tutulanlar | XML/hata sayfaları, YouTube Music, Hesaplar, Studio, yönlendirme rotaları ve transkript sitesi |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_getResourceText`, `GM_getResourceURL`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_notification`, `GM_openInTab`, `unsafeWindow` |
| Harici sayfa | `raingart.github.io/options.html` |
| Lisans | GPL-3.0 |

## Gizlilik ve Veri İşleme

- Eklenti ayarları userscript yöneticisi depolaması üzerinden işlenir.
- Yorum getirme YouTube API istekleri kullanır ve kişisel API anahtarı gerektirebilir.
- Kaynak kodu yapılandırılmış harici seçenek sayfasını açabilir.
- Script YouTube sayfa bağlamlarında çalışır ve tek tek eklentilerin ihtiyaç duyduğu sayfa verilerini okur.
- API anahtarları ve hesapla ilişkili veriler özel yapılandırma olarak korunmalıdır.

Yapılandırılmış API veya kaynak isteklerinin hedefini inceleyin. Etkin bir özellik uzak YouTube verisi istediğinde userscript yalnızca yerel çalışan bir araç değildir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Geniş eklenti kapsamı:** YouTube güncellemesi diğer eklentileri bozmadan tek bir eklentiyi etkileyebilir.
2. **Yönetici API'leri gereklidir:** Doğrudan Chromium çalıştırması desteklenmez.
3. **Yönetici uyumluluğu:** FireMonkey desteği eksiktir; Greasemonkey reddedilir; Stay test edilmemiştir.
4. **API anahtarı ve kota:** Yorum getirme YouTube API sınırlarına tabidir; kaynak kişisel anahtar olmadan 500 yorum sınırı belirtir.
5. **Sayfa kapsamı:** Bazı eklentiler yalnızca izleme sayfasında veya belirli bağlamlarda çalışır.
6. **Harici seçenek sayfası:** Yapılandırılmış seçenek sayfası efem360 deposunun dışındadır.
7. **DOM bağımlılığı:** Arayüz özelliklerinin çoğu mevcut YouTube seçicilerine ve sayfa yaşam döngüsüne bağlıdır.
8. **Bağımsız modüller:** Eklenti ayarları ve temizleme davranışları özelliğe göre değişir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Script desteklenmeyen yönetici hatası veriyor**

Yukarıda desteklenen olarak listelenen yöneticilerden birini kullanın. FireMonkey eksik destekli, Greasemonkey desteklenmiyor ve Stay test edilmemiştir.

**Bir eklenti görünmüyor veya çalışmıyor**

- Eklentinin etkin olduğunu doğrulayın.
- Geçerli sayfa türünün eklentinin desteklenen bağlamıyla eşleştiğini kontrol edin.
- Seçici veya API hataları için konsolu inceleyin.
- YouTube'un ilgili sayfa öğesini değiştirip değiştirmediğini kontrol edin.

**Yorum getirme 500 yorumda duruyor**

Kaynak, kişisel YouTube Data API anahtarı olmadan yorum getirme işleminin 500 yorumla sınırlı olduğunu belirtir. Daha fazla yorum isteniyorsa ilgili ayardan geçerli bir anahtar yapılandırın.

**YouTube değişikliğinden sonra özellik duruyor**

İlgili eklenti kimliğini ve çalışma fonksiyonunu belirleyin. Panel çok sayıda bağımsız özellik modülü içerir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Ayarlar eklenti kimlikleriyle ilişkilendirildiği için kararlı eklenti kimliklerini koruyun.
- Her eklentinin sayfa kapsamını ve temizleme davranışını ayrı tutun.
- Açık bir gerekçe olmadan ilgisiz özellikleri tek çalışma mantığında birleştirmeyin.
- API anahtarı işleme ve harici kaynakları gözden geçirin.
- Yorum API davranışını DOM tabanlı eklentilerden ayrı test edin.
- Yönetici uyumluluk kontrollerini kullanılan API'lerle eş zamanlı tutun.
- Eklentiler eklendiğinde veya kaldırıldığında özellik gruplarını güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve eklenti tanımlarını açıklar. Bütün eklentilerin her YouTube sayfa türünde veya userscript yöneticisinde canlı test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Geniş Gelişmiş Kontrol Paneli eklenti koleksiyonu için efem360 tarafından sürdürülen meta veri ve dokümantasyon. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilip sürdürülmektedir. Kaynak, kendi iç bildirimleri bulunan geniş bir eklenti uygulaması içerir; değiştirirken veya yeniden dağıtırken geçerli üst proje atıf ve lisans bildirimlerini koruyun.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Gelişmiş Kontrol Paneli` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://m.youtube.com/*`<br>`*://*.youtube-nocookie.com/embed/*`<br>`*://youtube.googleapis.com/embed/*`<br>`*://raingart.github.io/options.html*` |
| Hariç tutulan adresler | `*://*.youtube.com/*.xml*`<br>`*://*.youtube.com/error*`<br>`*://music.youtube.com/*`<br>`*://accounts.youtube.com/*`<br>`*://studio.youtube.com/*`<br>`*://*.youtube.com/redirect?*`<br>`*://*.youtubetranscript.com/*` |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_getResourceText`<br>`GM_getResourceURL`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_openInTab`<br>`unsafeWindow` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Advanced-Control-Panel/efem360-YouTube-Advanced-Control-Panel.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`, `setInterval`, `setTimeout`, `GM storage APIs`, `local/session storage`, `unsafeWindow`, `clipboard`

Kaynakta tanımlanan örnek DOM seçicileri: `td label[for]`, `.sortable`, `[data-modal]`, `#expander[collapsed]`, `#meta [collapsed] #more, [description-collapsed] #description #expand`, `span.bold.yt-formatted-string:not(:empty)`, `tp-yt-paper-dialog`, `input[type=search]`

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

- [Userscript kaynak kodu](./efem360-YouTube-Advanced-Control-Panel.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
