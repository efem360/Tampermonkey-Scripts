# Yalnızca Abone Olunan Kanalların Önerileri

**YouTube önerilerini abone olunan kanallarla sınırlar; kanal kimliği, handle ve eski kanal URL biçimlerini eşleştirerek abonelik kayıtlarını senkronize eder.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube önerilerini abone olunan kanallarla sınırlar; kanal kimliği, handle ve eski kanal URL biçimlerini eşleştirerek abonelik kayıtlarını senkronize eder.

YouTube'da betiği etkinleştirin. Betik abonelik verilerini userscript depolamasında tutar ve desteklenen öneri/akış öğelerini bu kayıtlarla karşılaştırır. İlk eşleştirme ve kanal verisi değişikliklerinde filtre sonucu değişebilir.

## Öne çıkan işlevler

- Abonelik veritabanı
- kanal kimliği/handle eşleştirme
- öneri filtreleme
- userscript depolamasında kalıcı kayıt.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_onerilerini_yalnizca_abone_olunan_kanallarla_sinirlandirin/YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_onerilerini_yalnizca_abone_olunan_kanallarla_sinirlandirin)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_onerilerini_yalnizca_abone_olunan_kanallarla_sinirlandirin/YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)

---

*Bu belge, YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
