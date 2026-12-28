<div align="center">

# ✦ efem360 YouTube Otomatik Özetleyici

### YouTube'un Yerleşik Ask Panelinden Otomatik Özet İsteme

**YouTube Ask panelini açan, özet istemi gönderen ve otomasyon, sohbet görünürlüğü ile oynatma listesi davranışı için klavye kontrolleri sunan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Auto-Summarizer.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube'un Ask paneli, özellik kullanılabilir olduğunda video hakkında soruları yanıtlayabilir ve özet sunabilir. Her video için paneli açıp özet istemini elle girmek tekrarlanan bir işlemdir.

efem360 YouTube Otomatik Özetleyici bu arayüz akışını otomatikleştirir. YouTube'un yerleşik Ask panelini açar, seçilen dilde özet istemini giriş alanına yazar ve gönderir.

Userscript bağımsız bir yapay zekâ modeli içermez ve özeti kendisi üretmez. İsteği YouTube'un Ask hizmeti işler ve yanıtı oluşturur.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen YouTube izleme sayfalarında yerleşik Ask panelini açar.
- Özet istemini otomatik gönderir.
- Otomatik özet özelliğini açıp kapatmayı destekler.
- Hemen manuel çalıştırmayı destekler.
- Özel istem tanımlamayı destekler.
- Her video veya liste başına bir kez oynatma listesi modları sunar.
- Ask panelini kapatma kısayolu içerir.
- Canlı sohbet görünürlüğü için kısayollar sunar.
- Tanılama komutu içerir.
- Kuyruğun ilk öğesini onay istemeden kaldırma komutu içerir.
- Oynatıcı kısayollarının kullanılabilir kalması için odağı yönetir.
- Otomasyon sırasında sayfayı kaydırmaz.

## Klavye Kısayolları

| Kısayol | İşlem |
|---|---|
| Alt+S | Otomatik özetleri aç/kapat |
| Alt+R | Hemen özet çalıştır; liste başına bir kez kısıtlamasını dikkate almaz |
| Alt+X | Ask panelini kapat |
| Alt+C | YouTube'un kendi kontrolüyle canlı sohbeti gizle/göster |
| Alt+Shift+C | Geçerli video için canlı sohbeti gizle/göster |
| Alt+P | Özel istem belirle; boş değer otomatik istem davranışına döner |
| Alt+O | Oynatma listesi modunu her video/liste başına bir kez olarak değiştir |
| Alt+H | Konsola tanılama bilgisi yazdır |
| Alt+Q | Kuyruğun ilk öğesini onay istemeden kaldır |

Klavye kısayolları tarayıcı veya diğer eklentilerin kısayollarıyla çakışabilir. Scriptin kısayolu alabilmesi için YouTube sayfasının etkin olması gerekir.

## Oynatma Listesi Modları

Script iki oynatma listesi davranışını destekler:

- **Her video:** Oynatma listesi ilerledikçe desteklenen her video için özet ister.
- **Liste başına bir kez:** Geçerli oynatma listesi dizisi için otomatik özet akışını yalnızca bir kez çalıştırır.

Alt+R manuel ve anlık bir işlemdir; liste başına bir kez kısıtlamasını dikkate almaz.

## İstem ve Dil Davranışı

Script YouTube'un kendi Ask giriş alanını kullanır. Varsayılan özet istemini veya Alt+P ile yapılandırılan özel istemi kullanabilir.

Kaynak açıklaması seçilen dilde özet istemi davranışını belirtir. Dil seçimi ve istem metni userscript'in kendi giriş mantığına aittir; üretilen özet YouTube'un çıktısıdır.

## Çalışma Şekli

1. Userscript desteklenen YouTube sayfasında çalışır.
2. Geçerli videoyu ve otomasyon durumunu kontrol eder.
3. Özet gerektiğinde yerleşik Ask panelini açar.
4. Panelin giriş kontrolünün kullanılabilir olmasını bekler.
5. Varsayılan veya özel istemi giriş alanına yazar.
6. İstemi YouTube arayüzü üzerinden gönderir.
7. YouTube isteği işler ve yanıtını görüntüler.

Script ayrı bir özet uç noktası çağırmaz.

## Odak ve Oynatıcı Kontrolleri

Kaynak yorumları otomasyonun sayfayı kaydırmadığını ve Ask girişi/sohbet düğmelerinin odağı tutmaması gerektiğini açıkça belirtir.

Bu davranış, panelle etkileşimden sonra L, J, K ve Space gibi normal YouTube oynatıcı kısayollarının kullanılabilir kalmasını amaçlar.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube izleme sayfasını açın veya yenileyin.
5. Otomasyonu açıp kapatmak için Alt+S, hemen özet çalıştırmak için Alt+R kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Auto-Summarizer.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Çerçeve davranışı | `@noframes` |
| Harici API | Tanımlanmamıştır |
| Kalıcı durum | Tarayıcı `localStorage` |

## Gizlilik ve Veri İşleme

- İstem ve otomasyon tercihleri tarayıcı localStorage alanında saklanır.
- Projeye ait özet sunucusu tanımlamaz.
- İstemi YouTube'un kendi Ask arayüzü üzerinden gönderir.
- İstem ve video bağlamını YouTube işler.
- İsteğin yalnızca yerel olarak işlendiği iddia edilmez.

Ask üzerinden hassas video veya istem bağlamı göndermeden önce YouTube'un gizlilik ve hizmet koşullarını inceleyin.

## Uyumluluk

Script standart YouTube masaüstü ve mobil izleme sayfalarını hedefler. Gömülü oynatıcıları, canlı sohbet sayfalarını ve kimlik kalıcılık rotalarını hedeflemez.

YouTube'un mevcut Ask paneli etiketlerine, giriş yapısına, kontrollerine ve sayfa gezinme davranışına bağlıdır.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Ask kullanılabilirliği:** Özellik geçerli hesap, bölge ve video için etkin olmalıdır.
2. **Arayüz bağımlılığı:** YouTube panel etiketlerini, giriş öğelerini veya DOM yapısını değiştirebilir.
3. **Hizmet bağımlılığı:** Özeti YouTube üretir; userscript yalnızca arayüzü otomatikleştirir.
4. **İstem bağımlılığı:** Özel istem geçerli Ask girişinin metni kabul etmesine bağlıdır.
5. **Oynatma listesi durumu:** Liste başına bir kez davranışı yerel duruma ve gezinmeye bağlıdır.
6. **Klavye çakışmaları:** Diğer tarayıcı veya eklenti kısayollarıyla çakışabilir.
7. **Bağımsız model yoktur:** Userscript yapay zekâ modeli barındırmaz veya çalıştırmaz.
8. **Çıktı garantisi yoktur:** Özetin kalitesi ve kullanılabilirliği YouTube tarafından belirlenir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Ask paneli açılmıyor**

- Geçerli hesap ve video için Ask özelliğinin kullanılabilir olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- YouTube'un Ask paneli kontrollerini değiştirip değiştirmediğini kontrol edin.

**İstem gönderilmiyor**

- Panelin yüklenmesini bekleyin.
- Beklenen giriş alanının bulunduğunu kontrol edin.
- Tarayıcı konsolundaki hataları inceleyin.

**Oynatma listesi otomasyonu yalnızca bir kez çalışıyor**

- Alt+O ile geçerli modu kontrol edin.
- Hemen manuel çalıştırma için Alt+R kullanın.
- Oynatma listesi gezinme durumunun tanındığını doğrulayın.

**Oynatıcı kısayolları çalışmıyor**

Kaynak kodu Ask girişi ve sohbet kontrollerinin odağı tutmamasını amaçlar. YouTube odak davranışını değiştirmişse odak yönetimi mantığı güncellenmelidir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Otomatik ve manuel çalıştırma yollarını ayrı tutun.
- Klavye kısayolu tablosunu kaynak davranışıyla eş zamanlı tutun.
- YouTube güncellemelerinden sonra Ask paneli seçicilerini yeniden kontrol edin.
- Sayfayı kaydırmama davranışını koruyun.
- Ask kontrollerinin gönderimden sonra odağı tutmadığını doğrulayın.
- Oynatma listesi modu ile saklanan durumu tutarlı tutun.
- YouTube'un ürettiği özetleri userscript'e atfetmeyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan etkileşim modelini açıklar. Tüm hesaplarda, bölgelerde, video türlerinde veya Ask dağıtımlarında canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Özel istem, oynatma listesi modu ve klavye kontrolleriyle ilk belgelenmiş otomatik Ask paneli özet akışı. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Otomatik Özetleyici` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `*://www.youtube.com/*`<br>`*://youtube.com/*`<br>`*://m.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Auto_Summarizer` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `requestAnimationFrame`, `setInterval`, `setTimeout`, `localStorage/sessionStorage`, `document.cookie`

Örnek DOM seçicileri: `ytd-engagement-panel-section-list-renderer`, `yt-chat-input-view-model`, `button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next`, `ytd-engagement-panel-section-list-renderer[target-id]`, `#chat-container`, `#panels-full-bleed-container`, `#panels`, `ytd-live-chat-frame`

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

- [Userscript kaynak kodu](./efem360-YouTube-Auto-Summarizer.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
