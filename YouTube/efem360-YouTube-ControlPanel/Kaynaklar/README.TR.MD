# Kaynaklar — efem360 YouTube Kontrol Paneli

Bu klasör, YouTube için bağımsız Tampermonkey userscript kaynaklarının merkezi arşividir.

> **Tek kaynak noktası:** Bağımsız YouTube userscript'lerinin güncel kaynak beslemesi bu klasörden alınmalıdır. Gelecekteki kaynak güncellemeleri ve yeni betik eklemeleri `efem360/Tampermonkey-Scripts` deposundaki bu dizine işlenir. `YouTube-Master-Hub` deposundaki `sources/` dizini aktarımın upstream/kaynak arşividir; bu projedeki merkezi dağıtım ve referans konumu değildir.

## Envanter

- **30 ana kaynak JavaScript dosyası:** Bu dizinin kökünde bulunur. Dosyalar bağımsız userscript kaynaklarıdır; bazıları alternatif sürüm, tarihsel kopya veya aynı gövdeye sahip varyant olabilir.
- **8 ham gelen kaynak:** [incoming/](./incoming/) altında korunur. Bunlar inceleme/karşılaştırma için alınmış kaynak girdileridir; doğrulanmış, yayıma hazır veya kurulum için önerilen betikler olarak değerlendirilmemelidir.
- **Eklenti çalışma dosyaları bu envantere dahil değildir:** `YouTube-Master-Hub/src/` altındaki WebExtension modülleri, background/content kodu, paylaşılan yardımcılar, vendor dosyaları ve derleme bağımlılıkları buraya kopyalanmaz. Bunlar bağımsız Tampermonkey userscript'i değildir.

## Kaynak besleme ve güncelleme kuralı

1. Bağımsız bir YouTube userscript'i eklenecek veya güncellenecekse değişiklik önce bu dizine yapılır.
2. Ana userscript kaynakları doğrudan bu klasörün kökünde tutulur.
3. Henüz sınıflandırılmamış veya yalnızca ham girdi olarak saklanan dosyalar `incoming/` altında tutulur.
4. WebExtension'ın çalışması için gereken modüller bu klasöre aktarılmaz ve bu arşivden çalışma zamanında yüklenmez.
5. Betiklerin `@homepageURL`, `@supportURL`, `@updateURL` ve `@downloadURL` metadata alanları varsa, dağıtım bağlantıları bu depodaki gerçek dosya konumunu göstermelidir. Dosya adı veya konumu değiştiğinde ilgili metadata yeniden kontrol edilir.
6. Bir kaynağın bu klasörde bulunması, canlı YouTube üzerinde test edildiği, güncel olduğu veya eklentiye entegre edildiği anlamına gelmez.

## Ham gelen kaynaklar

`incoming/` klasörü upstream `YouTube-Master-Hub/sources/incoming/` dizinindeki sekiz JS girdisini ayrı tutar. Bunlar ana kaynaklarla isim veya işlev bakımından örtüşebilir. Dosyalar kaynak karşılaştırması ve köken takibi için özgün halleriyle korunur; ana kaynak dosyalarının üzerine yazılmaz.

## Köken, lisans ve güvenlik

Bu arşivdeki her dosyanın aynı yazara ait olduğu veya aynı lisansla dağıtılabileceği varsayılmamalıdır. Bazı dosyalar üçüncü taraf kaynaklardan alınmış veya uyarlanmış olabilir; bazı dosyaların upstream kökeni/lisans izni ayrıca doğrulanmayı beklemektedir. Dosya başlığındaki `@author` veya `@license` alanı tek başına izin kanıtı değildir.

- [YouTube-Master-Hub kaynak kataloğu](https://github.com/efem360/YouTube-Master-Hub/blob/main/sources/SOURCE-CATALOG.tr.md)
- [Ek kaynak girdileri](https://github.com/efem360/YouTube-Master-Hub/blob/main/sources/ADDITIONAL-SOURCES.tr.md)
- [Çözümlenmemiş kaynak kökeni](https://github.com/efem360/YouTube-Master-Hub/blob/main/docs/UNRESOLVED-SOURCES.tr.md)
- [Üçüncü taraf bildirimleri](https://github.com/efem360/YouTube-Master-Hub/blob/main/THIRD-PARTY-NOTICES.md)

Kurulumdan önce kaynak kodunu, `@grant`, `@connect`, `@require`, `@match` ve diğer metadata izinlerini inceleyin. Özellikle harici `@require` adresleri ve proxy/API uç noktaları güven sınırının parçasıdır.

## Kurulum

1. Kurmak istediğiniz bağımsız JS dosyasını açın.
2. GitHub'da **Raw** görünümüne geçin.
3. Tampermonkey kurulum ekranında metadata ve izinleri kontrol edin.
4. Kurulumu yalnızca kaynağa ve istediği izinlere güveniyorsanız tamamlayın.

## Proje bağlantıları

- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [YouTube Control Panel klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel)
- [Master Hub upstream kaynak deposu](https://github.com/efem360/YouTube-Master-Hub/tree/main/sources)
- [Sorun bildirimi](https://github.com/efem360/Tampermonkey-Scripts/issues)

## Lisans

Proje kök lisansı yalnızca hakları proje sahibine ait olan özgün kod için geçerlidir. Üçüncü taraf kaynaklar kendi telif, lisans ve bildirim koşullarına tabidir. Bu klasörde arşivlenmiş olmak, üçüncü taraf bir dosya için yeniden dağıtım izni veya sahiplik beyanı oluşturmaz.
