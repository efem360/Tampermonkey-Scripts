<div align="center">

# ✦ efem360 Instagram Medya İndirici

### Gönderi ve Reels İçin Sayfa İçi İndirme Kontrolleri

**Instagram gönderileri ve Reels içerikleri için sayfa verilerinden ve görünür medya öğelerinden medya adresi çözümleyerek indirme kontrolleri ekleyen bir tarayıcı userscript'i.**

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-2.6.0-2563EB?style=for-the-badge)](./efem360-Instagram-Media-Downloader.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Teknik Mimari](#guide-implementation) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

efem360 Instagram Medya İndirici, desteklenen Instagram gönderilerinin işlem satırına indirme kontrolü ekler. Reels sayfalarında uygun bir işlem satırına satır içi düğme ekleyemediğinde kayan bir indirme kontrolü gösterebilir.

Script ayrı bir medya arama sitesi kullanmaz. Instagram'ın kendi gömülü sayfa verilerinden ve tarayıcıda gözlemlenen JSON yanıtlarından medya adreslerini belirlemeye çalışır; ardından sayfada zaten bulunan medya öğelerini yedek yöntem olarak kullanır.

Mevcut uygulama gönderiler ve Reels ile ilişkili fotoğraf ve videolara odaklanır. Kaynakta hikâye ve profil fotoğrafı adreslerini kaydeden dahili yapılar da bulunur; ancak bu sürüm bu medya türleri için kullanıcıya açık indirme kontrolleri sunmaz.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen gönderi işlem satırlarına indirme düğmesi ekler.
- Reels sayfasında satır içi düğme eklenemezse kayan indirme düğmesi oluşturabilir.
- Başlangıçta sayfa betiklerine gömülü JSON verilerini inceler.
- Sayfa bağlamındaki Fetch ve XMLHttpRequest yanıtlarını gözlemler.
- Yakalanan medya adreslerini gönderi kısa kodlarıyla ilişkilendirir.
- Video seçenekleri arasından piksel boyutlarına göre en büyük olanı seçer.
- Görsel adayları arasından piksel boyutlarına göre en büyük olanı seçer.
- Yakalanan veri yoksa görünür video ve görsel öğelerini yedek yöntem olarak kullanır.
- Kullanılabilir olduğunda Tampermonkey indirme desteğini kullanır.
- İndirme denemesi başarısız olduğunda medya adresini kopyalar ve yeni sekmede açar.
- Aynı işlem satırına yinelenen indirme kontrolü eklenmesini önler.

## Desteklenen Medya Çözümleme Yöntemleri

Script birden fazla çözümleme yolunu sırayla dener.

### Yakalanan Gönderi Verileri

Script JSON nesnelerini dolaşır ve kısa kod ile medya bilgisi içeren gönderi kayıtlarını arar.

Videolar için `video_versions` alanını inceler ve genişlik-yükseklik alanı en büyük olan adayı seçer.

Görseller için `image_versions2.candidates` alanını inceler ve genişlik-yükseklik alanı en büyük olan adayı seçer.

Carousel gönderilerinde carousel öğelerinin medya adreslerini toplar ve listeyi ana gönderinin kısa koduyla ilişkilendirir. Mevcut indirme işlemi bu listede saklanan ilk adresi kullanır.

### Hikâye ve Profil Verisi Yakalama

Kaynak kodunda hikâye medya adresleri ve profil fotoğrafı adresleri için ayrı bellek içi haritalar bulunur. İlgili veriler gözlemlenen yanıtlarda yer aldığında bu adresler yakalanabilir.

Bu sürümde özel bir hikâye indiricisi veya profil fotoğrafı indirme düğmesi yoktur. Bir adresin dahili olarak yakalanması, kullanıcıya açık bir indirme özelliği bulunduğu anlamına gelmez.

### DOM Yedek Yöntemi

Gönderi için yakalanmış medya adresi bulunamazsa script ilgili DOM alanını kontrol eder:

- Yeterli görüntü alanına ve blob olmayan `currentSrc` değerine sahip görünür video.
- Asgari doğal genişlik koşulunu karşılayan uygun görsel.
- Varsa `srcset` içindeki en geniş görsel adayı.
- Son yedek olarak görselin geçerli kaynak adresi.

Blob adresleri indirme/açma akışında kullanılmaz.

## İndirme Davranışı

Kullanıcı indirme düğmesine tıkladığında:

1. Script gönderi veya Reels sayfasıyla ilişkili medyayı çözümlemeye çalışır.
2. `GM_download` üzerinden indirme başlatmayı dener.
3. İndirme API'si hata veya zaman aşımı bildirirse medya adresini panoya kopyalar ve yeni sekmede açar.
4. Medya adresi çözümlenemezse geçerli sayfanın adresini panoya kopyalar.

Yedek yöntem, dosyanın tarayıcı tarafından otomatik kaydedileceğini garanti etmez. Sonuç; tarayıcı indirme ayarlarına, alanlar arası kısıtlamalara, medyanın erişilebilirliğine ve userscript yöneticisine bağlıdır.

## Kullanıcı Arayüzü

### Satır İçi İşlem Düğmesi

Script, desteklenen gönderi ve iletişim kutusu alanlarında tanınan Beğen simgesini içeren işlem satırını arar. Ardından bu satıra kompakt bir indirme kontrolü ekler.

Kontrol, mevcut işlem düğmeleriyle hizalanacak şekilde küçük tasarlanmıştır.

### Reels Kayan Düğmesi

Reels adreslerinde script, satır içi işlem düğmesinin eklenip eklenemediğini kontrol eder. Eklenemiyorsa ekranın sağ alt bölümüne sabit konumlu bir indirme düğmesi ekleyebilir.

Sayfa Reels rotasından çıktığında veya satır içi kontrol kullanılabilir hâle geldiğinde kayan düğme kaldırılır.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki JavaScript kaynak dosyasını açın.
3. İstenen izinleri onaylayarak script'i yöneticinize ekleyin.
4. Instagram'ı yenileyin.
5. Desteklenen gönderi veya Reels sayfasını açıp indirme kontrolünü kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-Instagram-Media-Downloader.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `2.6.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `unsafeWindow`, `GM_openInTab`, `GM_download`, `GM_setClipboard` |
| Ağ izin listesi | `instagram.com`, `cdninstagram.com`, `fbcdn.net` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici kütüphane | Yok |

<a id="guide-implementation"></a>

## Teknik Mimari

### Sayfa Bağlamında Gözlem

Script, `unsafeWindow` aracılığıyla sayfa bağlamına erişir ve özgün Fetch ile XMLHttpRequest metotlarını sarar.

Fetch sarmalayıcısı özgün istek Promise'ini sayfaya döndürürken JSON incelemesi için yanıtın bir kopyasını ayrıca işler. XHR sarmalayıcısı tamamlanan yanıtları gözlemler ve yanıt metnini JSON olarak ayrıştırmayı dener.

Yalnızca JSON nesnesi veya dizisi içeriyor gibi görünen yanıtlar medya çıkarımı için değerlendirilir.

### Bellek İçi Medya Dizini

Yakalanan adresler; gönderi kısa kodu veya ilgili hikâye/profil tanımlayıcısı üzerinden bellek içi nesnelerde saklanır.

Bu yapılar kalıcı bir arşiv değildir. Yalnızca geçerli sayfa yürütmesi boyunca bulunurlar ve sayfa verileri gözlemlendikçe yeniden oluşturulurlar.

### Yinelenen Kontrol Önleme

Daha önce işlenen işlem satırlarını izlemek için `WeakSet` kullanılır. Script ayrıca yeni bir düğme eklemeden önce mevcut indirme düğmesini kontrol eder.

Bir `MutationObserver`, Instagram yeni içerik eklediğinde veya sayfa alanlarını yeniden oluşturduğunda düğme ekleme rutinini çağırır.

## İzinler ve Harici İletişim

Userscript; sayfa bağlamına erişim, indirme, sekme açma ve pano işlemleri için izinler tanımlar.

Meta verilerdeki `@connect` girdileri, userscript yöneticisinin Instagram ve medya CDN alan adlarına istek yetkisi verebilmesini sağlar. Gözlemlenen yanıt yaklaşımı ayrı bir proje API'si gerektirmez.

Medya adresleri Instagram sayfa verilerinden veya medya öğelerinden alınır. İndirme/açma işlemini daha sonra tarayıcı yürütür.

## Gizlilik ve Veri İşleme

- Script projeye ait hesap veya bulut medya kütüphanesi tanımlamaz.
- Yakalanan medya adresleri sayfa belleğinde tutulur.
- İndirilen dosyaları proje sunucusuna yüklemez.
- Uzak JavaScript kütüphanesi yüklemez.
- Instagram'ın kendi sayfa verilerini ve medya adreslerini kullanır.
- Yedek işlem devreye girdiğinde medya adresi panoya kopyalanabilir.

Scriptin davranışı Instagram'ın kendi veri toplama faaliyetlerinin veya medya sunucusunun erişim kontrollerinin yerine geçmez.

## Sınırlamalar ve Uyumluluk

1. **DOM bağımlılığı:** Düğme konumu Instagram'ın mevcut gönderi kapsayıcılarına, işlem satırı yapısına ve Beğen simgesi etiketlerine bağlıdır.
2. **Yanıt bağımlılığı:** Medya yakalama, Instagram'ın gömülü betiklerde veya gözlemlenen yanıtlarda tanınabilir JSON verisi sunmasını gerektirir.
3. **Carousel davranışı:** Mevcut işlem yakalanan ilk carousel adresini kullanır; görünür slaytı seçtiğini garanti etmez.
4. **Hikâye/profil kontrolleri:** Hikâye ve profil fotoğrafı adreslerinin yakalanması, özel indirme kontrolü bulunduğu anlamına gelmez.
5. **Blob adresleri:** Blob tabanlı medya adresleri mevcut indirme/açma yolunda kullanılmaz.
6. **Reels yedek düğmesi:** Kayan düğme yalnızca satır içi işlem düğmesi eklenemediğinde kullanılır.
7. **İndirme izinleri:** Sonuç, userscript yöneticisinin indirme iznine ve tarayıcı ayarlarına bağlıdır.
8. **Site değişiklikleri:** Instagram JSON yapılarını, medya alanlarını, işlem satırı işaretlemesini ve erişilebilirlik etiketlerini değiştirebilir.
9. **Çözümleme garantisi yoktur:** Henüz yüklenmemiş veya gözlemlenen yanıtlarda bulunmayan medya script tarafından çözümlenemeyebilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**İndirme düğmesi görünmüyor**

- Scriptin Instagram'da etkin olduğunu doğrulayın.
- Kurulumdan sonra sayfayı yenileyin.
- Açık sayfada desteklenen gönderi veya Reels işlem satırı bulunduğunu kontrol edin.
- Instagram'ın Beğen simgesi etiketini veya işlem satırı yapısını değiştirip değiştirmediğini inceleyin.

**Düğme görünüyor ancak dosya inmiyor**

- Userscript yöneticisinin indirme iznini kontrol edin.
- Tarayıcı indirme ayarlarını ve engellenen indirme bildirimlerini inceleyin.
- Yedek yöntem çalıştıysa panodaki medya adresini kontrol edin.
- Medya adresinin hâlâ erişilebilir olduğunu doğrulayın.

**Carousel içindeki yanlış öğe indiriliyor**

Mevcut uygulama yakalanan carousel adreslerinin ilkini kullanır. O anda seçili slaytı takip edeceği garanti edilmez.

## Geliştirme ve Bakım

Script üzerinde değişiklik yaparken:

- Gönderi, Reels, hikâye ve profil fotoğrafı yakalama işlevlerinin ayrımını koruyun.
- Kullanıcıya açık kontrol eklenmedikçe dahili yakalama haritalarını indirme özelliği olarak tanımlamayın.
- Yedek yöntem sırasını koruyun ve değişiklikleri belgeleyin.
- Yeni yanıt ayrıştırma kodunun sayfanın özgün yanıtını tüketmediğini veya değiştirmediğini doğrulayın.
- Instagram arayüzü değiştiğinde işlem satırı seçicilerini yeniden kontrol edin.
- Meta veriler değişirse izin ve ağ alan adı tablolarını güncelleyin.

## Doğrulama Durumu

Bu belge kaynak uygulamayı ve tanımlı izinleri açıklar. Her Instagram medya türünün, carousel'in, tarayıcının veya indirme yapılandırmasının canlı ortamda test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.6.0 | Gönderi/Reels kontrolleri, gömülü ve yanıt verisi yakalama, DOM yedek yöntemi ve indirme/açma/pano yedek davranışlarını içeren mevcut kaynak sürümü. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Medya İndirici` |
| Sürüm | `2.6.0` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `unsafeWindow`<br>`GM_openInTab`<br>`GM_download`<br>`GM_setClipboard` |
| Harici bağlantı izinleri | `instagram.com`<br>`cdninstagram.com`<br>`fbcdn.net` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Media_Downloader` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js` |

### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `XMLHttpRequest`
- `unsafeWindow`
- `clipboard API`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

- `script`
- `div.x6s0dn4.x78zum5.x1a02dak, section, div`
- `svg`
- `div.x1a02dak`
- `video`
- `img`
- `header`
- `.ig_clean_dl`

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

### Depolama ve Veri Akışı

Kaynak taramasında sabit anahtarla çağrılan bir userscript/localStorage depolama işlemi bulunmadı.

Meta veride izin verilen harici ana makineler: `instagram.com`, `cdninstagram.com`, `fbcdn.net`.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Userscript'i eşleşen bir sayfada etkinleştirin ve başlangıç davranışını kontrol edin.
2. Scriptin temel özelliğini gerçek hedef öğe üzerinde doğrulayın.
3. Kaynakta `MutationObserver` varsa dinamik içerik veya SPA gezinmesi sonrasında yeniden çalıştığını kontrol edin.
4. Kaynakta depolama API'si varsa ayarların yeniden yükleme sonrasında korunup korunmadığını kontrol edin.
5. `@connect` veya `@require` tanımlıysa ilgili harici kaynağın erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmaması gerektiğini doğrulayın.
7. Site arayüzü değiştiğinde yukarıdaki seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodundan çıkarılan teknik başvuru bilgisidir; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-Instagram-Media-Downloader.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
