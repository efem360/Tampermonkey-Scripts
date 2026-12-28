<div align="center">

# ✦ efem360 YouTube Sekmeli Görünüm

### Açıklama, Yorumlar ve Önerileri Sağ Panel Sekmelerinde Sunma

**YouTube izleme sayfasındaki açıklama, yorum ve öneri alanlarını sağ taraftaki seçilebilir sekmeli panelde yeniden düzenleyen bağımsız userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Tabbed-Watch-Layout.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Standart YouTube izleme sayfası videoyu, açıklamayı, yorumları ve önerileri uzun bir sayfa düzeninde gösterir. Bu alanları aynı anda görüntülemek video çevresindeki kullanılabilir alanı azaltabilir ve tekrar tekrar kaydırmayı gerektirebilir.

efem360 YouTube Sekmeli Görünüm, açıklama, yorum ve önerileri ayrı sekmelere sahip sağ panelde toplar. İzleyici geçerli videodan ayrılmadan bu bölümler arasında geçiş yapabilir.

Bu bağımsız bir sürümdür. Uzak düzen kütüphanesi veya ayrı bir uygulama gerektirmez.



## Arşiv Kaynak Kopyası

Bu dizin, Tabbed Watch Layout userscript'inin YouTube ControlPanel kaynak koleksiyonundaki ayrı gelen kopyasını korur. Bağımsız olarak sürdürülen scriptin ana konumu kendi proje klasörüdür. Bu kopya kaynak karşılaştırması ve ControlPanel entegrasyon çalışmaları için saklanır.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen YouTube sayfalarında sağ tarafta sekmeli panel oluşturur.
- Açıklama, Yorumlar ve Öneriler sekmeleri sunar.
- Yinelenen içerik getirmek yerine YouTube'un mevcut sayfa bileşenlerini kullanır.
- Son seçilen sekmeyi hatırlar.
- Kullanılabiliyorsa etkin sekme değerini userscript yöneticisi depolamasında saklar.
- Yönetici depolama API'si kullanılamıyorsa localStorage yedek yöntemini kullanır.
- Durum penceresi sunar.
- Saklanan değer ve durum yönetimi için menü komutları içerir.
- Seçili masaüstü, mobil ve gömülü YouTube bağlamlarını destekler.
- Sayfa bağlamında ve erken başlatmayla çalışır.

## Sekme İçerikleri

### Açıklama

Geçerli videonun mevcut açıklama alanını sekme panelinde gösterir.

### Yorumlar

Geçerli videonun mevcut yorum alanını sekme panelinde gösterir. Yorumların yüklenmesi ve kullanılabilirliği YouTube tarafından yönetilmeye devam eder.

### Öneriler

Geçerli videoyla ilişkili içerikleri/önerileri sekme panelinde gösterir.

Script mevcut sayfa öğelerini yeniden düzenler; bağımsız öneri veya yorum servisi oluşturmaz.

## Seçili Sekmenin Saklanması

Script etkin sekmeyi userscript yöneticisinin depolama API'si üzerinden saklar. API kullanılamıyorsa localStorage yedek olarak kullanılır.

Kullanıcı başka bir video sayfasına geçtiğinde önceden seçilmiş sekme saklanan değerden geri yüklenebilir.

Userscript yöneticisinin saklanan değerlerini veya ilgili localStorage verisini temizlemek seçili sekmeyi sıfırlayabilir.

## Durum Penceresi ve Menü Entegrasyonu

Userscript durum penceresi içerir ve userscript yöneticisi üzerinden menü komutları kaydeder.

Saklanan değerleri okuma, yazma, silme ve listeleme; ayrıca depolama değişikliklerini gözlemleme işlevleri tanımlanmıştır. Bu API'ler durum ve yönetim arayüzünü destekler.

## Çalışma Şekli

1. Userscript sayfa bağlamında `document-start` zamanında başlar.
2. YouTube izleme sayfası bileşenlerinin kullanılabilir olmasını bekler.
3. Açıklama, yorum ve öneri kapsayıcılarını bulur.
4. Sağ tarafta sekmeli arayüz oluşturur.
5. Mevcut sayfa bileşenlerini ilgili sekme alanlarına yerleştirir.
6. Önceden seçilmiş sekmeyi okur ve geri yükler.
7. Kullanıcı başka bir sekme seçtiğinde görünür paneli günceller ve yeni seçimi saklar.

Script mevcut sayfa bileşenlerini taşıdığı veya yeniden düzenlediği için sonuç YouTube'un geçerli DOM yapısına bağlıdır.

<a id="guide-installation"></a>

## Kurulum

1. Tanımlı GM depolama ve menü API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Bir video izleme sayfası açıp sağ paneldeki sekmeleri kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Tabbed-Watch-Layout.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü, mobil ve seçili embed alan adları |
| Hariç tutulanlar | Canlı sohbet, canlı sohbet tekrarı, kimlik kalıcılığı ve seçili statik kaynaklar |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_registerMenuCommand`, `GM_unregisterMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_listValues`, `GM_addValueChangeListener` |
| Enjeksiyon bağlamı | Sayfa |
| Çerçeve davranışı | Meta verilerde tüm çerçeveler etkin |
| Harici API | Tanımlanmamıştır |
| Kalıcı depolama | localStorage yedekli userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

## Gizlilik ve Veri İşleme

- Script projeye ait kullanıcı hesabı sistemi tanımlamaz.
- Yorum veya açıklamaları harici sunucuya göndermez.
- Uzak düzen API'si tanımlamaz.
- Seçili sekmeyi userscript yöneticisi veya localStorage üzerinden yerel olarak saklar.
- YouTube tarafından zaten görüntülenen içeriği yeniden düzenler.

## Uyumluluk

Meta veriler YouTube masaüstü, mobil ve seçili gömülü oynatıcı alanlarını içerir. Canlı sohbet sayfaları, canlı sohbet tekrarı ve kimlik kalıcılık rotaları hariç tutulur.

Script mevcut YouTube açıklama, yorum ve öneri kapsayıcılarına bağlıdır. YouTube bunların yapısını veya yüklenme yaşam döngüsünü değiştirebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **DOM bağımlılığı:** YouTube sekme paneline taşınan kapsayıcıları değiştirebilir.
2. **İçerik yükleme:** Yorum ve önerilerin yüklenmesi YouTube'un kendi davranışına bağlıdır.
3. **Gömülü bağlamlar:** Çerçeve desteği gerçek gömülü sayfa yapısına bağlıdır.
4. **Depolama yedeği:** Seçili sekme yalnızca ilgili depolama verisi kullanılabilir kaldığı sürece geri yüklenir.
5. **Düzen çakışmaları:** Aynı sayfa bileşenlerini taşıyan başka scriptler veya stiller çakışabilir.
6. **Harici kaynak yoktur:** Bağımsız sürüm uzak düzen kütüphanesi indirmez.
7. **Duyarlı düzen farklılığı:** Sekme panelinin konumu ekran boyutuna ve YouTube düzen değişikliklerine göre farklılaşabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Sekme paneli görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- İzleme sayfasını yenileyin.
- Beklenen açıklama, yorum ve öneri kapsayıcılarının bulunduğunu kontrol edin.
- Konsoldaki başlatma hatalarını inceleyin.

**Bir sekme boş**

İlgili YouTube bileşeni henüz yüklenmemiş veya geçerli video/hesap için kullanılamıyor olabilir.

**Seçili sekme hatırlanmıyor**

Userscript yöneticisi depolama izinlerini ve localStorage kullanılabilirliğini kontrol edin. Saklanan verinin temizlenmesi seçimi sıfırlar.

**Başka userscript etkinleştirildikten sonra sayfa düzeni bozuluyor**

Açıklama, yorum veya öneri kapsayıcılarını taşıyan scriptleri devre dışı bırakıp yeniden deneyin. Birden fazla düzen scripti aynı öğeleri hedefleyebilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Üç sekme hedefini YouTube'un mevcut kapsayıcılarıyla eş zamanlı tutun.
- Depolama yedek davranışını koruyun.
- Sayfa bağlamı yürütmesini ve çerçeve kapsamını yeniden kontrol edin.
- Mevcut sayfa öğelerini taşımak yeterliyse gereksiz kopyalamadan kaçının.
- Canlı sohbet ve kimlik sayfası hariç tutmalarını doğru tutun.
- Sekmeler, kalıcılık veya desteklenen sayfa türleri değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve açıklanan düzen modelini açıklar. Her YouTube sayfa türünde, gömülü sayfada veya tarayıcıda canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Açıklama, yorum ve öneriler için ilk bağımsız sekmeli düzen sürümü. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Sekmeli Görünüm (Bağımsız)` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://www.youtube.com/embed/*`<br>`https://www.youtube-nocookie.com/embed/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | `https://www.youtube.com/live_chat*`<br>`https://www.youtube.com/live_chat_replay*`<br>`https://www.youtube.com/persist_identity*`<br>`/^https?://\S+\.(txt&#124;png&#124;jpg&#124;jpeg&#124;gif&#124;xml&#124;svg&#124;manifest&#124;log&#124;ini)[^\/]*$/` |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_registerMenuCommand`<br>`GM_unregisterMenuCommand`<br>`GM_getValue`<br>`GM_setValue`<br>`GM_deleteValue`<br>`GM_listValues`<br>`GM_addValueChangeListener` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | `page` |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Tabbed-Watch-Layout/efem360-YouTube-Tabbed-Watch-Layout.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `requestAnimationFrame`, `setTimeout`, `GM storage APIs`, `local/session storage`, `Trusted Types`

Kaynakta tanımlanan örnek DOM seçicileri: `.tyt-tab-btn`, `.tyt-panel`, `ytd-watch-flexy`, `#secondary-inner`, `#secondary`, `#tyt-panel-info`, `#tyt-panel-comments`, `#tyt-panel-related`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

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

- [Userscript kaynak kodu](./efem360-YouTube-Tabbed-Watch-Layout.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
