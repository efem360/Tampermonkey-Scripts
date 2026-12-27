# YouTube Master Hub 2.2.0

**YouTube araçlarını merkezi panelde birleştiren 2.2.0 nesil dağıtımdır. Otomatik beğeni, kara liste, Shorts, üst bar, beğenmeme sayıları, Premium logo ve yorum düzeni modüllerini yönetir.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-Master-Hub.js](./efem360-Master-Hub.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube araçlarını merkezi panelde birleştiren 2.2.0 nesil dağıtımdır. Otomatik beğeni, kara liste, Shorts, üst bar, beğenmeme sayıları, Premium logo ve yorum düzeni modüllerini yönetir.

YouTube sayfasında Master Hub panelini açın ve modülleri etkinleştirin/devre dışı bırakın. Bu dosya ControlPanel klasöründeki 2.3.3 kararlı sürümünden ayrı, eski bir dağıtımdır; ikisini birlikte kurmayın.

## Öne çıkan işlevler

- Modül tabanlı yönetim
- GM depolama
- Return YouTube Dislike API bağlantısı
- panel bildirimleri.

## Kısayollar ve kontroller

**Ctrl+Alt+Y:** Master Hub panelini açar.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_Master-Hub/efem360-Master-Hub.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-Master-Hub.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-Master-Hub.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_Master-Hub)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_Master-Hub/efem360-Master-Hub.js)

---

*Bu belge, efem360-Master-Hub.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
