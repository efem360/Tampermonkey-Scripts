# YouTube Otomatik Özetleyici

**YouTube Soru/Ask panelini otomatik açar ve video özeti istemi gönderir. Alt tuş kombinasyonlarıyla otomatik çalışma, anlık özet, panel ve canlı sohbet yönetimi sağlar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Otomatik-Ozetleyici.js](./efem360-YouTube-Otomatik-Ozetleyici.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube Soru/Ask panelini otomatik açar ve video özeti istemi gönderir. Alt tuş kombinasyonlarıyla otomatik çalışma, anlık özet, panel ve canlı sohbet yönetimi sağlar.

Alt+S otomatik özeti aç/kapat; Alt+R hemen çalıştır; Alt+X paneli kapat; Alt+C canlı sohbeti aç/kapat; Alt+Shift+C geçerli video için sohbeti değiştir; Alt+P özel istem; Alt+O oynatma listesi modu; Alt+H konsol tanılaması; Alt+Q kuyruktaki ilk öğeyi siler.

## Öne çıkan işlevler

- Alt kısayolları
- otomatik özet
- dil seçimi
- özel istem
- oynatma listesi modu
- canlı sohbet görünürlüğü
- kuyruk yönetimi.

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
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Otomatik_Ozetleyici/efem360-YouTube-Otomatik-Ozetleyici.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Otomatik-Ozetleyici.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Otomatik-Ozetleyici.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Otomatik_Ozetleyici)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Otomatik_Ozetleyici/efem360-YouTube-Otomatik-Ozetleyici.js)

---

*Bu belge, efem360-YouTube-Otomatik-Ozetleyici.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
