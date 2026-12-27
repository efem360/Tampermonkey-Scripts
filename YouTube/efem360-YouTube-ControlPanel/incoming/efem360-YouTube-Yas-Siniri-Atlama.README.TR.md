# YouTube Yaş Sınırı Atlama Modülü

**Yaş doğrulama veya oturum açma gerektiren bazı video durumlarında alternatif oynatma akışlarını dener. YouTube, YouTube Music ve gömülü oynatıcı adreslerini hedefler; başarı garantisi yoktur.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Yas-Siniri-Atlama.js](./efem360-YouTube-Yas-Siniri-Atlama.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Yaş doğrulama veya oturum açma gerektiren bazı video durumlarında alternatif oynatma akışlarını dener. YouTube, YouTube Music ve gömülü oynatıcı adreslerini hedefler; başarı garantisi yoktur.

Betik sayfa yüklenirken çalışır ve desteklenen durumlarda alternatif oynatma/istek akışını dener. Harici proxy uç noktaları ve YouTube erişim politikaları sonucu etkiler. Kimlik doğrulama veya yaş doğrulama kısıtlamalarını her durumda aşacağı varsayılmamalıdır.

## Öne çıkan işlevler

- Yaş/oturum gereksinimi durumlarını algılama
- alternatif istek/oynatma akışları
- YouTube Music ve embed kapsamı
- proxy bağımlılığı.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Yas-Siniri-Atlama.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Yas-Siniri-Atlama.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.

**Yerleşim notu:** Bu dosya `incoming` klasöründe entegrasyon/ayrı betik kaynağı olarak tutulur. Aynı işlev Master Hub içinde etkinse ikinci kez kurup çalıştırmayın.

## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Yas-Siniri-Atlama.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Yas-Siniri-Atlama.js)

---

*Bu belge, efem360-YouTube-Yas-Siniri-Atlama.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
