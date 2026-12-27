# YouTube Kontrol Merkezi • Master Hub 2.2.0

**YouTube özelliklerini merkezi panelde birleştiren eski Master Hub sürümüdür. Otomatik beğeni, kara liste, Shorts, üst bar, beğenmeme sayıları, Premium logo ve yorum yerleşimi gibi modülleri yönetir.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Master-Hub.js](./Master-Hub.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube özelliklerini merkezi panelde birleştiren eski Master Hub sürümüdür. Otomatik beğeni, kara liste, Shorts, üst bar, beğenmeme sayıları, Premium logo ve yorum yerleşimi gibi modülleri yönetir.

Bu dosya 2.2.0 sürümünün bağımsız dağıtımıdır. YouTube sayfasında Tampermonkey menüsünden veya panel arayüzünden yönetilir. Yeni ControlPanel sürümünün yerine geçmez; tarihsel/alternatif sürüm olarak değerlendirin.

## Öne çıkan işlevler

- Merkezi modül anahtarları
- modül etkinleştirme/devre dışı bırakma
- kayıtlı ayarlar
- Return YouTube Dislike bağlantısı.

## Kısayollar ve kontroller

**Ctrl+Alt+Y:** Master Hub panelini açar.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Master-Hub/Master-Hub.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Master-Hub.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Master-Hub.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Master-Hub)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Master-Hub/Master-Hub.js)

---

*Bu belge, Master-Hub.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
