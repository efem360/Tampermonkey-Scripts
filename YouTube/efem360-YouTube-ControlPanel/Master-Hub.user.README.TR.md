# Master Hub 2.3.3 Kararlı Sürüm

**YouTube, YouTube Music ve Studio kapsamındaki seçili özellikleri tek panelden yöneten kararlı Master Hub sürümüdür. Yerleşik araçları ve entegre modülleri etkinleştirip devre dışı bırakır.**

| Bilgi | Değer |
|---|---|
| Betik dosyası | [Master-Hub.user.js](./Master-Hub.user.js) |
| Geliştirici | Kemal Kalender (efem360) |
| Sürüm | Kaynak dosyanın `@version` alanı |
| Platform | Kaynak dosyanın `@match` alanları |
| Kullanıcı betiği yöneticisi | Tampermonkey veya metadata'daki GM API'lerini destekleyen uyumlu yönetici |

## Amaç ve çalışma biçimi

YouTube, YouTube Music ve Studio kapsamındaki seçili özellikleri tek panelden yöneten kararlı Master Hub sürümüdür. Yerleşik araçları ve entegre modülleri etkinleştirip devre dışı bırakır.

Paneli Ctrl+Alt+Y ile açın veya Tampermonkey menüsündeki kayıtlı komutu kullanın. Modülleri panelden etkinleştirip kapatın. Aynı modülü bağımsız userscript olarak da kurduysanız çift çalışmayı önlemek için iki taraftan birini devre dışı bırakın.

## Öne çıkan işlevler

- Merkezi modül paneli
- modül arama/etkinleştirme
- ayar saklama
- YouTube ve YouTube Music modülleri
- Return YouTube Dislike ve Gist entegrasyon izinleri.

## Kısayollar ve kontroller

**Ctrl+Alt+Y:** Master Hub panelini açar.



## Kurulum ve güncelleme

1. [Tampermonkey](https://www.tampermonkey.net/) gibi bir userscript yöneticisi kurun.
2. [Betik dosyasını açıp yükleyin](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub.user.js).
3. Betiğin yalnızca kaynak metadata'sında tanımlanan alan adlarında çalıştığını kontrol edin.
4. Güncelleme için aynı betik yöneticisinin güncelleme mekanizmasını kullanın; proje dosyasını doğrudan değiştirmeyin.

## İzinler, veri ve dış bağlantılar

Gerekli `@grant`, `@connect`, `@require` ve benzeri izinlerin kesin listesi [betik başlığında](./Master-Hub.user.js) tutulur. İzinler bu dosyanın gerçek metadata'sından okunmalıdır; bu belge izin kapsamını genişletmez. Betiğin sakladığı tercihler ve kullandığı servisler yukarıdaki işlev açıklamasında belirtilmiştir.

## Uyumluluk ve sınırlar

- Hedef sitenin arayüzü veya dahili API'leri değişirse betiğin bazı seçicileri/akışları güncelleme gerektirebilir.
- Harici servis kullanan özellikler ilgili servisin erişilebilirliğine bağlıdır.
- Kurulu başka userscript'lerle aynı DOM alanını değiştiren özellikler görsel veya işlevsel çakışma oluşturabilir.



## Bağlantılar

- [Kaynak kod](./Master-Hub.user.js)
- [GitHub proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Raw kurulum bağlantısı](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Master-Hub.user.js)

---

*Bu belge, Master-Hub.user.js dosyasına özeldir. Betiğin gerçek davranışı ve izinleri için kaynak kodu esas alınır.*
