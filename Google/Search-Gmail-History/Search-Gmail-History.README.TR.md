# Gmail Geçmiş Görüşmeleri Ara

**Gmail ve Google Contacts içindeki tanınan e-posta adreslerinin yanına arama düğmesi ekler. Adresin tüm, gelen veya giden yazışmalarını Gmail sorgularıyla arar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Search-Gmail-History.js](./Search-Gmail-History.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Gmail ve Google Contacts içindeki tanınan e-posta adreslerinin yanına arama düğmesi ekler. Adresin tüm, gelen veya giden yazışmalarını Gmail sorgularıyla arar.

E-posta adresinin yanındaki mektup simgesini kullanın. Menüden tüm yazışmaları, gelenleri veya gönderilenleri arayın. Arama Gmail'de yeni sekmede açılabilir; betik ayrıca adresi kopyalama işlevi içerir.

## Öne çıkan işlevler

- Adres yanında arama simgesi
- gelen/giden/tümü filtreleri
- yeni sekmede Gmail araması
- e-posta adresi kopyalama.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Search-Gmail-History/Search-Gmail-History.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Search-Gmail-History.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Search-Gmail-History.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Search-Gmail-History)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Search-Gmail-History/Search-Gmail-History.js)

---

*Bu belge, Search-Gmail-History.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
