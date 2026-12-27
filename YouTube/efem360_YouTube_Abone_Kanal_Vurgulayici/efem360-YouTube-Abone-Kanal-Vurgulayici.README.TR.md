# Abone Kanal Vurgulayıcı

**Abone olunan kanalları kanal kimliği, handle ve kanal adına göre eşleştirir; YouTube sayfasındaki eşleşen bağlantıları yeşil renkle vurgular.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [efem360-YouTube-Abone-Kanal-Vurgulayici.js](./efem360-YouTube-Abone-Kanal-Vurgulayici.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

Abone olunan kanalları kanal kimliği, handle ve kanal adına göre eşleştirir; YouTube sayfasındaki eşleşen bağlantıları yeşil renkle vurgular.

YouTube sayfalarında otomatik çalışır. Abonelik kayıtları userscript depolamasında tutulur; senkronizasyon için Gist erişim izni kullanılır. Durum arayüzü üzerinden senkronizasyonun tamamlanıp tamamlanmadığını kontrol edin.

## Öne çıkan işlevler

- Kanal kimliği/handle/ad eşleştirme
- yeşil vurgu
- kalıcı abonelik listesi
- Gist senkronizasyonu.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Abone_Kanal_Vurgulayici/efem360-YouTube-Abone-Kanal-Vurgulayici.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./efem360-YouTube-Abone-Kanal-Vurgulayici.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./efem360-YouTube-Abone-Kanal-Vurgulayici.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Abone_Kanal_Vurgulayici)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Abone_Kanal_Vurgulayici/efem360-YouTube-Abone-Kanal-Vurgulayici.js)

---

*Bu belge, efem360-YouTube-Abone-Kanal-Vurgulayici.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
