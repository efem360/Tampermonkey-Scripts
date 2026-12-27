# LinkedIn External Viewer

**LinkedIn'in izin verdiği erişim pencereleri ve koşulları içinde herkese açık profilleri oturum açmadan görüntülemeye yardımcı olur. Authwall ve yönlendirme davranışlarını ele alır; erişim garantisi vermez.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Linkedin-Externa-Viewer.js](./Linkedin-Externa-Viewer.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

LinkedIn'in izin verdiği erişim pencereleri ve koşulları içinde herkese açık profilleri oturum açmadan görüntülemeye yardımcı olur. Authwall ve yönlendirme davranışlarını ele alır; erişim garantisi vermez.

LinkedIn'de herkese açık bir profil bağlantısını açın. Betik, desteklenen public görüntüleme akışını kullanır. LinkedIn'in erişim sınırları, hız kısıtlamaları ve bölgesel davranışları nedeniyle sonuç değişebilir; sürekli veya sınırsız erişim sağlamaz.

## Öne çıkan işlevler

- Public profil akışını destekleme
- authwall yönlendirmelerini yönetme
- bazı Google Identity/oturum açma bileşenlerini engelleme
- erişim koşullarına bağlı çalışma.

## Kısayollar ve kontroller

**Klavye kısayolu:** Kaynakta kullanıcıya atanmış özel bir kısayol belgelenmemiştir; betik otomatik çalışır veya sayfa/menü kontrollerini kullanır.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Linkedin-Externa-Viewer.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Linkedin-Externa-Viewer.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/Linkedin-Externa-Viewer)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js)

---

*Bu belge, Linkedin-Externa-Viewer.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
