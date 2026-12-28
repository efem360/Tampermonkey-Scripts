<div align="center">

# ✦ efem360 YouTube Otomatik Özet İstemi

### YouTube'un Yerleşik Ask Panelini Otomatikleştirme

**YouTube'un yerleşik Ask panelini açan ve özet istemi gönderen; otomasyon, sohbet görünürlüğü ve oynatma listesi davranışı için klavye kontrolleri sunan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-0.19-2563EB?style=for-the-badge)](./YouTube-Auto-Summary-Prompt.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

</div>

---

## Genel Bakış

YouTube'un Ask paneli, video hakkında soru sormak ve özet istemek için kullanılabilir. Her video için paneli açma ve aynı istemi gönderme adımlarını tekrarlamak zaman alabilir.

efem360 YouTube Otomatik Özet İstemi, bu etkileşimi YouTube'un mevcut Ask arayüzü üzerinden otomatikleştirir. Yerleşik paneli bulur, özet istemini giriş alanına yazar ve gönderir. Bağımsız bir yapay zekâ modeli içermez ve özeti kendisi üretmez.

Özet yanıtı YouTube'un kendi Ask özelliği tarafından oluşturulur. Kullanılabilirlik; hesap, bölge, dağıtım, video ve hizmet koşullarına bağlıdır.

## Temel Özellikler

- Otomasyon çalıştığında YouTube'un yerleşik Ask panelini açar.
- Panelin kendi giriş alanı üzerinden özet istemi gönderir.
- Otomatik özet özelliğini açıp kapatmayı destekler.
- Manuel özet çalıştırma komutu sunar.
- Özel istem tanımlamayı destekler.
- Oynatma listesi işleme modları sunar.
- Ask panelini kapatma kontrolü sağlar.
- Canlı sohbet görünürlüğü için kısayollar sunar.
- Tarayıcı konsoluna tanılama bilgisi yazdıran kısayol içerir.
- Kuyruğun ilk öğesini kaldırma komutu içerir.

## Klavye Kısayolları

| Kısayol | İşlem |
|---|---|
| Alt+S | Otomatik özetleri aç/kapat |
| Alt+R | Hemen özet çalıştır |
| Alt+X | Ask panelini kapat |
| Alt+C | YouTube'un kendi kontrolüyle canlı sohbeti aç/kapat |
| Alt+Shift+C | Yalnızca geçerli video için sohbet görünürlüğünü değiştir |
| Alt+P | Özel istem belirle; boş değer otomatik davranışa döner |
| Alt+O | Oynatma listesi modunu değiştir: her video veya liste başına bir kez |
| Alt+H | Tarayıcı konsoluna tanılama bilgisi yazdır |
| Alt+Q | Onay istemeden kuyruğun ilk öğesini kaldır |

Klavye kısayolları tarayıcı, işletim sistemi veya başka eklentilerin kısayollarıyla çakışabilir. Yalnızca YouTube sayfası etkin durumdayken kullanın.

## Oynatma Listesi Davranışı

Script, otomatik özetin her video için mi yoksa liste başına yalnızca bir kez mi çalışacağını belirleyen bir oynatma listesi modu içerir.

Manuel çalıştırma kısayolu hemen işlem başlatır ve oynatma listesi için tanımlanan "bir kez" kısıtlamasını dikkate almaz.

Mevcut uygulama notlarına göre scriptin durum ve istem tercihleri tarayıcı localStorage alanında tutulur.

## Otomasyon Nasıl Çalışır?

1. Userscript desteklenen YouTube sayfasında çalışır.
2. Geçerli videoyu ve otomasyon durumunu kontrol eder.
3. Gerektiğinde YouTube'un yerleşik Ask panelini açar.
4. Panelin istem giriş alanını bulur.
5. Seçili veya varsayılan özet istemini alana yazar.
6. İstemi YouTube arayüzü üzerinden gönderir.
7. İsteği YouTube işler ve kendi yanıtını görüntüler.

Script YouTube'un sayfa kontrollerine bağlıdır ve ayrı bir özet API'si çağırmaz.

## Gereksinimler

- Uyumlu bir userscript yöneticisine sahip tarayıcı.
- Desteklenen bir YouTube izleme sayfası.
- Ask özelliğinin geçerli hesap ve video için kullanılabilir olması.
- Çalışan internet bağlantısı.
- Scriptin beklediği Ask paneli kontrollerinin ve giriş alanlarının mevcut olması.

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki JavaScript dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube izleme sayfasını açın veya yenileyin.
5. Otomasyonu açıp kapatmak için Alt+S, hemen özet çalıştırmak için Alt+R kullanın.

[Userscript kaynak kodunu aç / kur](./YouTube-Auto-Summary-Prompt.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| Sürüm | `0.19` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici API | Yok |
| Kalıcı durum | Tarayıcı `localStorage` |

Mevcut meta verilerde Tampermonkey GM API izni tanımlanmamıştır.

## Gizlilik ve Veri İşleme

- Script istem ve otomasyon durumunu tarayıcı localStorage alanında saklar.
- Ayrı proje hesabı sistemi tanımlamaz.
- Projeye ait özet sunucusu tanımlamaz.
- İstemi YouTube'un kendi Ask arayüzü üzerinden gönderir.
- Video ve istem işleme işlemleri YouTube tarafından yürütülür.

Ask üzerinden gönderilen istem ve video bağlamı YouTube'un hizmet davranışına ve politikalarına tabidir. İçeriğin yalnızca yerel olarak işlendiğini varsaymayın.

## Uyumluluk ve Sınırlamalar

1. **Ask kullanılabilirliği:** Özellik geçerli hesap, bölge ve video için etkin olmalıdır.
2. **Arayüz bağımlılığı:** YouTube panel etiketlerini, düğmeleri, giriş alanlarını veya DOM yapısını değiştirebilir.
3. **Hizmet bağımlılığı:** Script arayüzü otomatikleştirir; özeti YouTube üretir.
4. **İstem davranışı:** Özel istem içeriği, panelin metin girişini kabul etmesine bağlıdır.
5. **Oynatma listesi davranışı:** Liste başına bir kez modu, scriptin yerel durumuna ve oynatma listesi gezinme mantığına bağlıdır.
6. **Klavye çakışmaları:** Tarayıcı veya diğer eklentilerin kısayollarıyla çakışabilir.
7. **Bağımsız model yoktur:** Userscript yapay zekâ modeli içermez veya barındırmaz.
8. **Özet kalitesi garantisi yoktur:** Sonuç YouTube'un Ask hizmeti tarafından oluşturulur.

## Sorun Giderme

**Ask paneli açılmıyor**

- Geçerli video/hesap için Ask özelliğinin kullanılabilir olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- YouTube'un Ask paneli kontrollerini değiştirip değiştirmediğini kontrol edin.

**İstem gönderilmiyor**

- Panelin tamamen yüklendiğini doğrulayın.
- İstem giriş alanının kullanılabilir olduğunu kontrol edin.
- Tarayıcı konsolundaki hataları inceleyin.

**Oynatma listesindeki her video için otomatik özet çalışmıyor**

- Alt+O ile mevcut oynatma listesi modunu kontrol edin.
- Hemen çalıştırmak için Alt+R kullanın.
- Geçerli videoda Ask panelinin kullanılabilir olduğunu doğrulayın.

**Klavye kısayolu çalışmıyor**

- YouTube sayfasına odaklanın.
- Tarayıcı veya eklenti kısayolu çakışmalarını kontrol edin.
- Başka bir odaklı giriş alanının tuş olayını tüketmediğini doğrulayın.

## Geliştirme ve Bakım

Scripti güncellerken:

- Otomatik ve manuel çalıştırma ayrımını koruyun.
- Klavye kısayolu haritası değişirse belgeyi güncelleyin.
- YouTube güncellemelerinden sonra Ask paneli seçicilerini ve etiketlerini yeniden kontrol edin.
- Oynatma listesi modunun kayıtlı durumla tutarlı çalışmasını sağlayın.
- YouTube tarafından üretilen yanıtı userscript'in ürettiği bir sonuç olarak tanımlamayın.
- İstem işleme veya depolama davranışı değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen etkileşim modelini açıklar. Tüm YouTube hesaplarında, bölgelerde, video türlerinde veya Ask özelliği dağıtımlarında canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 0.19 | Yerleşik Ask paneli otomasyonu, özet istemi gönderimi, özel istem, oynatma listesi modu ve klavye kontrollerini içeren mevcut belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Proje Bağlantıları

- [Userscript kaynak kodu](./YouTube-Auto-Summary-Prompt.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
