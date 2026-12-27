# YouTube Yaş Sınırı Atlama

**Yaş/oturum kısıtlaması olan bazı YouTube, YouTube Music ve gömülü video akışlarında alternatif oynatma yöntemleri dener; üçüncü taraf proxy hizmetlerine bağımlıdır.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Yas-Siniri-Atlama.js](./efem360-YouTube-Yas-Siniri-Atlama.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Yaş/oturum kısıtlaması olan bazı YouTube, YouTube Music ve gömülü video akışlarında alternatif oynatma yöntemleri dener; üçüncü taraf proxy hizmetlerine bağımlıdır.

Sayfa yüklenirken otomatik çalışır. Proxy uç noktalarının erişilebilirliği ve YouTube'nun sunucu tarafı kontrolleri belirleyicidir. Her videoda çalışacağı veya yaş doğrulama şartlarını kesin olarak kaldıracağı garanti edilmez.

## Öne çıkan işlevler

- Yaş/oturum kısıtlaması tespiti
- alternatif proxy/oynatma isteği
- masaüstü/mobil/Music/embed kapsamı.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Yas_Siniri_Atlama/efem360-YouTube-Yas-Siniri-Atlama.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Yas-Siniri-Atlama.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Yas-Siniri-Atlama.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Yas_Siniri_Atlama)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Yas_Siniri_Atlama/efem360-YouTube-Yas-Siniri-Atlama.js)

---

*Bu belge, efem360-YouTube-Yas-Siniri-Atlama.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
