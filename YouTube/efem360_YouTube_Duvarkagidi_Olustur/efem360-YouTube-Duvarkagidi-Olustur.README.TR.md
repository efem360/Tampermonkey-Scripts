# YouTube Duvarkağıdı Oluştur

**Bilgisayardan seçilen JPG/PNG/WebP görselini YouTube arka planı yapar. Görseli uzaktaki sunucuya yüklemez; userscript depolamasında saklar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Duvarkagidi-Olustur.js](./efem360-YouTube-Duvarkagidi-Olustur.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Bilgisayardan seçilen JPG/PNG/WebP görselini YouTube arka planı yapar. Görseli uzaktaki sunucuya yüklemez; userscript depolamasında saklar.

Tampermonkey menüsündeki duvarkağıdı görseli seç komutunu kullanın. Betik görseli tarayıcıda işler, boyut sınırını uygular ve userscript depolamasına kaydeder. Kayıtlı görseli kaldırmak/değiştirmek için aynı menü komutlarını kullanın.

## Öne çıkan işlevler

- Yerel görsel seçimi
- JPEG/PNG/WebP
- tarayıcı içi yeniden işleme
- 1.9 MB sınırı
- uzak sunucuya yükleme yok.

## Kısayollar ve kontroller

**Klavye kısayolu:** Menü komutu kullanılır; ayrıca atanmış bir tuş kombinasyonu belgelenmemiştir.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Duvarkagidi_Olustur/efem360-YouTube-Duvarkagidi-Olustur.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Duvarkagidi-Olustur.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Duvarkagidi-Olustur.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Duvarkagidi_Olustur)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Duvarkagidi_Olustur/efem360-YouTube-Duvarkagidi-Olustur.js)

---

*Bu belge, efem360-YouTube-Duvarkagidi-Olustur.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
