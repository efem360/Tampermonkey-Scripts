# YouTube Otomatik Özetleyici

**YouTube izleme sayfasındaki Soru/Ask panelini açar, seçilen dilde özet istemi gönderir ve panel, canlı sohbet, oynatma listesi ve kuyruk için klavye kısayolları sağlar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Youtube-Otomatik-Soru-Sordur.js](./Youtube-Otomatik-Soru-Sordur.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube izleme sayfasındaki Soru/Ask panelini açar, seçilen dilde özet istemi gönderir ve panel, canlı sohbet, oynatma listesi ve kuyruk için klavye kısayolları sağlar.

Alt+S otomatik özeti açıp kapatır; Alt+R hemen özet çalıştırır; Alt+X Ask panelini kapatır; Alt+C canlı sohbeti değiştirir; Alt+Shift+C geçerli video için sohbet görünürlüğünü değiştirir; Alt+P özel istemi düzenler; Alt+O oynatma listesi modunu değiştirir; Alt+H tanılama çıktısı verir; Alt+Q kuyruktaki ilk öğeyi kaldırır.

## Öne çıkan işlevler

- Otomatik özet
- dil seçimi
- özel istem
- oynatma listesi için her video/bir kez modu
- canlı sohbet kontrolü
- kuyruk ve tanılama.

## Kısayollar ve kontroller

**Alt+S, Alt+R, Alt+X, Alt+C, Alt+Shift+C, Alt+P, Alt+O, Alt+H, Alt+Q:** Aşağıdaki kullanım bölümünde açıklanan özet ve sohbet kontrolleri.

- **Alt+S:** Otomatik özetlemeyi aç/kapat.
- **Alt+R:** Beklemeden özet isteği gönder.
- **Alt+X:** Ask panelini kapat.
- **Alt+C:** YouTube canlı sohbetini aç/kapat.
- **Alt+Shift+C:** Yalnızca geçerli video için canlı sohbet görünürlüğünü değiştir.
- **Alt+P:** Özel özet istemini düzenle.
- **Alt+O:** Oynatma listesi modunu değiştir (her video / liste başına bir kez).
- **Alt+H:** Konsola tanılama bilgisi yazdır.
- **Alt+Q:** Kuyruktaki ilk öğeyi kaldır.

## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Otomatik_Soru_Sordur/Youtube-Otomatik-Soru-Sordur.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Youtube-Otomatik-Soru-Sordur.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Youtube-Otomatik-Soru-Sordur.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Youtube_Otomatik_Soru_Sordur)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Youtube_Otomatik_Soru_Sordur/Youtube-Otomatik-Soru-Sordur.js)

---

*Bu belge, Youtube-Otomatik-Soru-Sordur.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
