# YouTube Music Kontrol Merkezi 7.0

**YouTube Music için yüzen kontrol paneli, tema seçenekleri, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve yerel ses önbelleği sunar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Youtube-Music-Control-paneli.js](./Youtube-Music-Control-paneli.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube Music için yüzen kontrol paneli, tema seçenekleri, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve yerel ses önbelleği sunar.

music.youtube.com üzerinde paneli açıp özellikleri ve tema/ekolayzır ayarlarını yönetin. Panel konumu ve tercihleri betiğin kendi ayar deposunda tutulur. Ses önbelleği ve Opus davranışları tarayıcı desteğine bağlıdır.

## Öne çıkan işlevler

- Yüzen panel
- tema ve özel arka plan/vurgu
- 5 bant EQ/preamp
- tek parça tekrarı
- otomatik duraklatma kontrolü
- önbellek ve Opus seçenekleri.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Music_Control_paneli/Youtube-Music-Control-paneli.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Youtube-Music-Control-paneli.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Youtube-Music-Control-paneli.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Youtube_Music_Control_paneli)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Music_Control_paneli/Youtube-Music-Control-paneli.js)

---

*Bu belge, Youtube-Music-Control-paneli.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
