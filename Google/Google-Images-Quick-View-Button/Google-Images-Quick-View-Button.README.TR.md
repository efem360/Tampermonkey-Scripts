# Google Görseller Hızlı Görüntüleyici

**Google Görseller sonuçlarına hızlı görüntüleme düğmeleri ekler. F1 ile sonuçları tarar; eklenen kamera düğmesi orijinal görseli yeni sekmede açar.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Google-Images-Quick-View-Button.js](./Google-Images-Quick-View-Button.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Google Görseller sonuçlarına hızlı görüntüleme düğmeleri ekler. F1 ile sonuçları tarar; eklenen kamera düğmesi orijinal görseli yeni sekmede açar.

Google Görseller aramasını açın ve F1 tuşuna basın. Betik tanıdığı görsel sonuçlarına düğme ekler. İlgili kamera düğmesine tıklayarak görseli ayrı sekmede açın. Yeni yüklenen sonuçlar da izlenir.

## Öne çıkan işlevler

- F1 taraması
- sonuç kartına görsel düğmesi
- orijinal görseli yeni sekmede açma
- dinamik sonuçları izleme.

## Kısayollar ve kontroller

**F1:** Görsel sonuçlarını tara ve hızlı görüntüleme düğmelerini ekle.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Google-Images-Quick-View-Button.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Google-Images-Quick-View-Button.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Google-Images-Quick-View-Button)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js)

---

*Bu belge, Google-Images-Quick-View-Button.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
