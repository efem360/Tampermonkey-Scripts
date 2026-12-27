# Oynatma Ekranı Sekmeli Görünüm Modülü

**Video açıklaması, yorumlar ve önerilen içerikleri sağ panelde sekmeler hâlinde sunar; ayrıca durum ve bilgilendirme penceresi içerir.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js](./efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Video açıklaması, yorumlar ve önerilen içerikleri sağ panelde sekmeler hâlinde sunar; ayrıca durum ve bilgilendirme penceresi içerir.

YouTube izleme sayfasında sekmeli panel otomatik oluşturulur. Tampermonkey menü komutları ve paneldeki kontroller kullanılır. Gömülü oynatıcı ve mobil sayfalar metadata'da belirtilen kapsamla sınırlıdır.

## Öne çıkan işlevler

- Açıklama/yorum/öneri sekmeleri
- sağ panel
- durum penceresi
- sayfa içi ayar komutları.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.

**Yerleşim notu:** Bu dosya `incoming` klasöründe entegrasyon/ayrı betik kaynağı olarak tutulur. Aynı işlev Master Hub içinde etkinse ikinci kez kurup çalıştırmayın.

## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js)

---

*Bu belge, efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
