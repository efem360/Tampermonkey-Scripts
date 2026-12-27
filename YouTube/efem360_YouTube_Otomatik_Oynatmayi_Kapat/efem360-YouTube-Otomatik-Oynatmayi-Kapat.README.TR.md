# Otomatik Oynatmayı Kapat

**Oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts içeriklerindeki otomatik oynatma davranışını devre dışı bırakır.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Otomatik-Oynatmayi-Kapat.js](./efem360-YouTube-Otomatik-Oynatmayi-Kapat.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts içeriklerindeki otomatik oynatma davranışını devre dışı bırakır.

YouTube'da etkinleştirildiğinde desteklenen otomatik oynatma kontrollerini kapalı tutar. Oynatma listesi ve Shorts geçiş davranışlarını YouTube'nun sayfa durumu üzerinden izler; kullanıcı kısayolu gerekmez.

## Öne çıkan işlevler

- Oynatma listesi otomatik ilerlemesini kapatma
- kanal tanıtım videosu
- ana sayfa önizleme
- Shorts otomatik oynatma.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Otomatik_Oynatmayi_Kapat/efem360-YouTube-Otomatik-Oynatmayi-Kapat.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Otomatik-Oynatmayi-Kapat.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Otomatik-Oynatmayi-Kapat.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Otomatik_Oynatmayi_Kapat)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Otomatik_Oynatmayi_Kapat/efem360-YouTube-Otomatik-Oynatmayi-Kapat.js)

---

*Bu belge, efem360-YouTube-Otomatik-Oynatmayi-Kapat.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
