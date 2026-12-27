# YouTube Abonelik Filtresi

**YouTube ana sayfa, izleme önerileri ve keşfet akışlarını abonelik kayıtlarıyla eşleştirerek yalnızca abone olunan kanallara göre filtreler.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Abonelik-Filtresi.js](./efem360-YouTube-Abonelik-Filtresi.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube ana sayfa, izleme önerileri ve keşfet akışlarını abonelik kayıtlarıyla eşleştirerek yalnızca abone olunan kanallara göre filtreler.

YouTube'da etkinleştirin. Filtre, abonelik veritabanını kullanarak desteklenen akış kartlarını değerlendirir. İlk çalıştırmada abonelik listesi/kanal eşleştirme verilerinin oluşması gerekebilir.

## Öne çıkan işlevler

- Ana sayfa ve öneri filtreleme
- abonelik veritabanı
- kanal kimliği/handle eşleştirme
- saklanan tercih.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Abonelik_Filtresi/efem360-YouTube-Abonelik-Filtresi.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Abonelik-Filtresi.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Abonelik-Filtresi.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Abonelik_Filtresi)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Abonelik_Filtresi/efem360-YouTube-Abonelik-Filtresi.js)

---

*Bu belge, efem360-YouTube-Abonelik-Filtresi.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
