# Master Hub 2.2.0 Yedek Sürümü

**Master Hub 2.2.0 sürümünün arşiv kopyasıdır. Geri dönüş ve sürüm karşılaştırması içindir; güncel kurulum hedefi değildir.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Master Hub 2.2.0 sürümünün arşiv kopyasıdır. Geri dönüş ve sürüm karşılaştırması içindir; güncel kurulum hedefi değildir.

Yalnızca eski sürüme dönmek veya davranış karşılaştırması yapmak gerektiğinde kullanın. Kurmadan önce aktif sürümle aynı anda çalışmadığından emin olun; normal kullanım için proje kökündeki güncel Master-Hub.user.js dosyasını tercih edin.

## Öne çıkan işlevler

- Arşivlenmiş 2.2.0 kaynak
- geri yükleme ve karşılaştırma amacı
- aktif sürüm değildir.

## Kısayollar ve kontroller

**Klavye kısayolu:** Bu arşiv sürümü günlük kullanım için değildir.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Backup/Master-Hub-2.2.0-backup.user.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Master-Hub-2.2.0-backup.user.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Bu dosya arşiv içindir; normal kurulum için güncel sürümü tercih edin.

**Arşiv uyarısı:** Bu dosya eski bir sürüm yedeğidir. Güncel sürümle aynı anda etkinleştirmeyin.

## Bağlantılar

- [Kaynak kod](./Master-Hub-2.2.0-backup.user.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/Backup)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Backup/Master-Hub-2.2.0-backup.user.js)

---

*Bu belge, Master-Hub-2.2.0-backup.user.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
