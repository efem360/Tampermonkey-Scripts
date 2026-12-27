# YouTube Hız Kontrol Paneli

**YouTube oynatıcı kontrol çubuğuna 0.5x artışlarla 5.0x'e kadar hız düğmeleri ekler; mevcut hızı gösterir ve varsayılan hıza dönmeyi sağlar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Hiz-Kontrol-Paneli.js](./efem360-YouTube-Hiz-Kontrol-Paneli.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube oynatıcı kontrol çubuğuna 0.5x artışlarla 5.0x'e kadar hız düğmeleri ekler; mevcut hızı gösterir ve varsayılan hıza dönmeyi sağlar.

Video oynatıcı kontrol çubuğundaki hız düğmelerini kullanın. 0.5x–5.0x aralığındaki düğmeler oynatma hızını değiştirir; hız göstergesine tıklamak 1.0x'e dönmek için kullanılır.

## Öne çıkan işlevler

- 0.5x adım
- 0.5x–5.0x aralığı
- anlık hız göstergesi
- 1.0x sıfırlama.

## Kısayollar ve kontroller

**Klavye kısayolu:** Ayrı bir tuş kombinasyonu yoktur; oynatıcı kontrol çubuğundaki hız düğmeleri kullanılır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hiz_Kontrol_Paneli/efem360-YouTube-Hiz-Kontrol-Paneli.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Hiz-Kontrol-Paneli.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Hiz-Kontrol-Paneli.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hiz_Kontrol_Paneli)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hiz_Kontrol_Paneli/efem360-YouTube-Hiz-Kontrol-Paneli.js)

---

*Bu belge, efem360-YouTube-Hiz-Kontrol-Paneli.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
