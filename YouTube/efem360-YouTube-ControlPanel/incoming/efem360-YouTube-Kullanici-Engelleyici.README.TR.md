# YouTube Kullanıcı Engelleyici Modülü

**Kara listeye alınan kanalların video ve yorumlarını gizler; beyaz liste, Shorts gizleme ve ek filtre tercihleri sunar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Kullanici-Engelleyici.js](./efem360-YouTube-Kullanici-Engelleyici.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Kara listeye alınan kanalların video ve yorumlarını gizler; beyaz liste, Shorts gizleme ve ek filtre tercihleri sunar.

YouTube'da Tampermonkey menü komutları ve betiğin arayüzü üzerinden kanal engelleme/beyaz liste ayarlarını yönetin. Liste ve tercihler userscript depolamasında saklanır.

## Öne çıkan işlevler

- Kara liste
- beyaz liste
- video/yorum gizleme
- Shorts filtreleme
- kullanıcı tercihlerini saklama.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Kullanici-Engelleyici.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Kullanici-Engelleyici.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.

**Yerleşim notu:** Bu dosya `incoming` klasöründe entegrasyon/ayrı betik kaynağı olarak tutulur. Aynı işlev Master Hub içinde etkinse ikinci kez kurup çalıştırmayın.

## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Kullanici-Engelleyici.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Kullanici-Engelleyici.js)

---

*Bu belge, efem360-YouTube-Kullanici-Engelleyici.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
