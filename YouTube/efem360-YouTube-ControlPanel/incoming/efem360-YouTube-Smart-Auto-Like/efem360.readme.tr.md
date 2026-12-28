<div align="center">

# ✦ efem360 YouTube Akıllı Otomatik Beğeni

### Yapılandırılan İzleme Yüzdesinden Sonra Videoyu Beğenme

**Geçerli video, kullanıcının belirlediği izleme yüzdesine ulaştığında YouTube üzerinde gerçek Beğen işlemi gönderebilen userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Smart-Auto-Like.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Bir videonun belirli bir bölümünü izledikten sonra beğenmek normalde oynatmayı takip etmeyi ve Beğen düğmesine manuel tıklamayı gerektirir.

efem360 YouTube Akıllı Otomatik Beğeni, geçerli izleme sayfasını takip eder ve izlenen yüzde yapılandırılmış eşiğe ulaştığında YouTube'un Beğen kontrolüne tıklamayı dener.

Bu işlem kullanıcının YouTube hesap durumunu değiştirir. Yalnızca görsel bir gösterge değildir. Eşik değerini gözden geçirin ve otomatik beğeni istemiyorsanız scripti devre dışı bırakın.



## Arşiv Kaynak Kopyası

Bu dizin, Smart Auto Like userscript'inin YouTube ControlPanel kaynak koleksiyonundaki ayrı gelen kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür. Bu kopya kaynak karşılaştırması ve ControlPanel entegrasyon çalışmaları için saklanır.

<a id="guide-features"></a>

## Temel Özellikler

- Geçerli YouTube izleme sayfasını takip eder.
- Video oynatma zamanı ve süresinden izlenen yüzdeyi hesaplar.
- Yapılandırılabilir eşik kullanır.
- Mevcut kaynakta varsayılan izleme eşiği %50'dir.
- Hedef yüzdeyi oynatıcı çubuğunda gösterir.
- Otomatik Beğen istatistiklerini takip eder.
- Eşik, hata ayıklama tercihi ve istatistikleri userscript yöneticisi üzerinden saklar.
- Yapılandırma için Tampermonkey menü komutları sunar.

## Eşik Davranışı

Mevcut varsayılan eşik %50'dir.

Geçerli videonun izlenme yüzdesi yapılandırılan değere ulaştığında script YouTube Beğen kontrolünü etkinleştirmeyi dener.

Daha düşük eşik Beğen işleminin daha erken denenmesine, daha yüksek eşik ise videonun daha büyük bir bölümünün izlenmesinin beklenmesine neden olur.

## Önemli: Gerçek Beğen İşlemi Yapar

Eşik değerine ulaşıldığında script YouTube'un gerçek Beğen kontrolüyle etkileşime girer.

Bunun sonucunda:

- Video hesabın beğenilen videolarına eklenebilir.
- İşlem oturum açılmış YouTube hesabıyla ilişkilendirilir.
- Script her video için ayrı onay istemeden hesap durumunu değiştirebilir.
- Userscript'i devre dışı bırakmak gelecekteki otomatik işlemleri durdurur; daha önce gönderilmiş Beğen işlemlerini geri almaz.

Otomatik beğeni istenmiyorsa scripti devre dışı bırakın veya işlemin çalışmayacağı bir eşik/yapılandırma belirleyin.

## İstatistikler ve Saklanan Ayarlar

Kaynak kodu şu değerleri userscript yöneticisi depolaması üzerinden kullanır:

- `likePercentage`: yapılandırılmış izleme eşiği.
- `debugMode`: tanılama kayıtları tercihi.
- `likedCount`: otomatik Beğen sayacı.

Saklanan istatistik, script tarafından tutulan bir sayaçtır. YouTube'un resmi hesap raporu değildir ve script dışında kaldırılan veya değiştirilen Beğen işlemlerini yansıtmayabilir.

## Çalışma Şekli

1. Userscript standart YouTube izleme URL'sinde çalışır.
2. Yapılandırılmış eşiği ve saklanan istatistikleri okur.
3. Geçerli video ve oynatıcıyı belirler.
4. Oynatma ilerlemesini izler.
5. İzlenen yüzdeyi hesaplar.
6. Eşik aşıldığında ve geçerli çalışma sırasında video daha önce işlenmemişse Beğen kontrolüne tıklamayı dener.
7. Yerel istatistiği ve oynatıcı çubuğundaki hedef göstergesini günceller.

Kesin etkileşim YouTube'un mevcut oynatıcı ve Beğen düğmesi DOM yapısına bağlıdır.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Varsayılan eşik ve menü ayarlarını inceleyin.
5. YouTube izleme sayfalarında etkinleştirin.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Smart-Auto-Like.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | Video kimliği içeren YouTube masaüstü ve mobil izleme URL'leri |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-end` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` |
| Harici API | Yok |
| Kalıcı depolama | Userscript yöneticisi depolaması |

## Gizlilik ve Veri İşleme

- Script harici analiz uç noktası tanımlamaz.
- İzleme yüzdesi verisini efem360 sunucusuna göndermez.
- Eşik, hata ayıklama tercihi ve Beğen istatistiklerini userscript yöneticisi üzerinden saklar.
- YouTube'un kendi Beğen kontrolüyle etkileşime girer.
- Sonuçta oluşan Beğen işlemini YouTube oturum açılmış hesap altında işler.

## Uyumluluk

Meta veriler video kimliği içeren standart masaüstü ve mobil YouTube izleme URL'lerini hedefler.

Script YouTube'un mevcut oynatıcı zaman bilgisine ve Beğen düğmesi yapısına bağlıdır. Oynatıcı, gezinme yaşam döngüsü veya düğme etiketlerindeki değişiklikler davranışı etkileyebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Hesap işlemi:** Script gerçek Beğen işlemi yapar.
2. **Eşik doğruluğu:** Oynatma yüzdesi video öğesinin bildirdiği zaman ve süreye dayanır.
3. **Oynatıcı bağımlılığı:** YouTube oynatıcı değişiklikleri ilerleme takibini etkileyebilir.
4. **Düğme bağımlılığı:** Beğen kontrolü tanımlanabilir ve etkileşime açık olmalıdır.
5. **Otomatik geri alma yoktur:** Scripti kapatmak daha önce gönderilen Beğen işlemlerini kaldırmaz.
6. **Yerel istatistik:** Sayaç userscript yöneticisinde saklanır ve YouTube'un resmi metriği değildir.
7. **Harici API yoktur:** Mevcut uygulama üçüncü taraf Beğen servisine dayanmaz.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Video beklenen yüzdeye ulaştığında beğenilmiyor**

- Yapılandırılmış eşiği kontrol edin.
- Videonun desteklenen izleme URL'sinde olduğunu doğrulayın.
- Beğen kontrolünün bulunduğunu kontrol edin.
- YouTube'un oynatıcı zaman bilgisini veya düğme yapısını değiştirip değiştirmediğini inceleyin.

**Videolar çok erken beğeniliyor**

Eşiği yükseltin veya scripti devre dışı bırakın. Varsayılan değer %50'dir.

**İstatistikler YouTube ile uyuşmuyor**

Script sayacı kendi otomatik işlemlerini kaydeder. Script dışında yapılan hesap işlemlerini veya videonun Beğen durumunda sonradan gerçekleşen değişiklikleri yansıtmayabilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Gerçek hesap işlemi yaptığını arayüzde ve belgelerde açıkça belirtin.
- Güvenli varsayılan eşiği koruyun ve yapılandırmayı bulunabilir tutun.
- Tek sayfa gezinmesinde aynı videonun tekrar tekrar beğenilmesini önleyin.
- Oynatıcı değişikliklerinden sonra izleme yüzdesi hesaplamasını yeniden kontrol edin.
- Saklanan istatistik açıklamasını doğru tutun.
- Eşik davranışı veya menü komutları değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve belgelenen davranışı açıklar. Her YouTube oynatıcı durumu veya hesap yapılandırmasında canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Yapılandırılabilir izleme eşiği, oynatıcı çubuğu göstergesi, otomatik Beğen işlemi ve yerel istatistikleri içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Akıllı Otomatik Beğeni` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/watch?v=*`<br>`https://m.youtube.com/watch?v=*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-end` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_registerMenuCommand` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Smart-Auto-Like/efem360-YouTube-Smart-Auto-Like.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setInterval`, `setTimeout`, `GM storage APIs`

Kaynakta tanımlanan örnek DOM seçicileri: `video`, `button`, `#autoLikerMarker`, `.ytp-progress-bar`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: `likePercentage`, `debugMode`, `likedCount`, `totalWatchTime`

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Scripti eşleşen bir sayfada etkinleştirip başlangıç davranışını kontrol edin.
2. Ana özelliği hedef sayfa öğesi üzerinde doğrulayın.
3. DOM gözlemi varsa dinamik içerik ve SPA gezinmesi sonrasında yeniden çalışmayı kontrol edin.
4. Depolama varsa ayarların sayfa yenilemesinden sonra korunmasını doğrulayın.
5. Harici bağlantı veya bağımlılık varsa erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmadığını doğrulayın.
7. Site güncellemelerinde meta verileri ve seçicileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Smart-Auto-Like.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
