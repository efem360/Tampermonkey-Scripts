# Master Hub 2.4.0 Önizleme

**Master Hub'ın geliştirme önizlemesidir. YouTube ve YouTube Music özelliklerini kompakt, aranabilir panelde toplar; modül arama, yalnızca etkin modülleri gösterme ve modül ayarlarına erişim sağlar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Master-Hub-2.4.0-preview.user.js](./Master-Hub-2.4.0-preview.user.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Master Hub'ın geliştirme önizlemesidir. YouTube ve YouTube Music özelliklerini kompakt, aranabilir panelde toplar; modül arama, yalnızca etkin modülleri gösterme ve modül ayarlarına erişim sağlar.

Bu dosya önizlemedir; kararlı sürümün yerine otomatik geçmez. Paneli Ctrl+Alt+Y ile açın. Test amacıyla ayrı userscript olarak kurun ve kararlı Master-Hub.user.js ile aynı anda etkinleştirmeyin.

## Öne çıkan işlevler

- Kompakt panel
- modül arama
- etkin modül filtresi
- modül sayacı
- modül bilgi/ayar kontrolleri
- önceki modül ve ayar anahtarlarını koruma hedefi.

## Kısayollar ve kontroller

**Ctrl+Alt+Y:** Master Hub panelini açar.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub-2.4.0-preview.user.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Master-Hub-2.4.0-preview.user.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.

**Önizleme uyarısı:** Geliştirme sürümüdür; kararlı sürümün yerine geçmez ve test amacıyla ayrı tutulmalıdır.

## Bağlantılar

- [Kaynak kod](./Master-Hub-2.4.0-preview.user.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub-2.4.0-preview.user.js)

---

*Bu belge, Master-Hub-2.4.0-preview.user.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
