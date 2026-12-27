# YouTube İzleyici Modu

**YouTube arayüzündeki içerik üretici/Studio yönetim girişlerini gizleyerek izleme odaklı daha sade bir görünüm oluşturur.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Izleyici-Modu.js](./efem360-YouTube-Izleyici-Modu.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube arayüzündeki içerik üretici/Studio yönetim girişlerini gizleyerek izleme odaklı daha sade bir görünüm oluşturur.

Betik YouTube sayfalarında otomatik çalışır ve eşleşen yönetim bağlantılarını arayüzden gizler. Kanal/video yönetimi için bu bağlantılara ihtiyaç duyduğunuzda betiği geçici olarak kapatın.

## Öne çıkan işlevler

- İçerik üretici yönetim bağlantılarını gizleme
- izleme odaklı arayüz
- DOM öğelerini otomatik tanıma.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Izleyici_Modu/efem360-YouTube-Izleyici-Modu.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Izleyici-Modu.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Izleyici-Modu.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Izleyici_Modu)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Izleyici_Modu/efem360-YouTube-Izleyici-Modu.js)

---

*Bu belge, efem360-YouTube-Izleyici-Modu.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
