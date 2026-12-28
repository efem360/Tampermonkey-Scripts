<div align="center">

# ✦ efem360 Instagram Akış ve Gönderi Genişletici

### Daha Geniş Akış, Gönderi ve Profil İçerik Alanları

**Instagram masaüstü arayüzündeki seçili içerik kapsayıcılarının mevcut ekran genişliğini daha fazla kullanmasını sağlayan CSS odaklı bir userscript.**

Script yalnızca sayfa düzenini değiştirir. İçerik indirmez, hesap verilerini değiştirmez ve Instagram ağ isteklerine müdahale etmez.

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.1-2563EB?style=for-the-badge)](./efem360-Instagram-Feed-and-Post-Expander.js)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

Instagram; akış öğelerini, gönderi ayrıntılarını, açıklamaları, yorumları ve profil içeriklerini konumlandırmak için genişlik sınırları ve iç içe kapsayıcılar kullanır. Bazı masaüstü düzenlerinde bu sınırlar, içerik çevresinde kullanılmayan yatay alan bırakabilir.

efem360 Instagram Akış ve Gönderi Genişletici, seçili maksimum genişlik kurallarını gevşeten ve belirli içerik alanlarını kullanılabilir genişliğe taşıyan bir stil sayfası ekler.

Script yalnızca görsel sunumu değiştirir. Gönderi, açıklama, yorum, profil veya medya verilerinin kendisini değiştirmez.

<a id="guide-features"></a>

## Temel Özellikler

- Instagram içerik kapsayıcılarındaki seçili maksimum genişlik sınırlarını gevşetir.
- Belirli akış ve gönderi kapsayıcılarına `width: 100%` uygular.
- Seçili makale/gönderi içeriklerini ve yorum alanlarını genişletir.
- Belirli gönderi yapılarında minimum genişlik kuralları uygular.
- Profil ve tekil gönderi düzenlerinde kullanılan bazı kapsayıcıları hedefler.
- DOM öğelerini sürekli yeniden düzenlemek yerine CSS stil sayfası kullanır.
- Kullanılabilir olduğunda `GM_addStyle`, aksi durumda yerel style öğesi kullanır.
- Stil kurallarının erken uygulanabilmesi için document-start zamanında çalışır.

## Düzenlenen Alanlar

Stil sayfası, Instagram arayüzündeki birden fazla öğe grubunu hedefler.

### Akış ve Ana İçerik Kapsayıcıları

Seçili iç içe düzen kapsayıcılarına şu kurallar uygulanır:

- `max-width: inherit !important`
- `width: 100% !important`

Bu tanımlar, hedeflenen öğelerdeki bazı sabit veya sınırlandırılmış genişlikleri kaldırır.

### Makale ve Gönderi İçerikleri

Stil sayfası, `article` öğelerinin belirli alt öğelerini hedefler ve desteklenen içerik yapılarında minimum genişlik veya tam genişlik kuralları uygular.

Amaç, gönderi ve ilişkili içerik alanlarına yatay olarak daha fazla yer sağlamaktır. Kesin görünüm Instagram'ın oluşturduğu DOM yapısına bağlıdır.

### Profil ve Gönderi Görünümleri

Ek seçiciler, profil ve tekil gönderi bağlamlarında kullanılan bazı düzen kapsayıcılarını hedefler. Script yeni bir düzen paneli oluşturmaz ve gönderi verilerini ayrı bir arayüze taşımaz.

## Scriptin Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. Instagram'a özgü seçicileri içeren bir CSS metni tanımlar.
3. `GM_addStyle` fonksiyonunun kullanılabilir olup olmadığını kontrol eder.
4. Kullanılabiliyorsa stil sayfasını userscript yöneticisi API'si üzerinden ekler.
5. Kullanılamıyorsa bir `style` öğesi oluşturur ve document head veya document element içerisine ekler.
6. Instagram'ın tek sayfa uygulaması tarafından daha sonra eklenenler dâhil, eşleşen öğelere tarayıcı CSS kurallarını uygular.

Stil sayfası sayfaya eklendikten sonra etkin kaldığı için aynı CSS tanımlarını tekrar uygulamak üzere sürekli DOM taraması yapılması gerekmez.

<a id="guide-installation"></a>

## Kurulum

1. Tarayıcınıza bir userscript yöneticisi kurun.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Instagram için etkinleştirin.
5. Instagram sayfasını yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-Instagram-Feed-and-Post-Expander.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `1.0.1` |
| Çalıştırma zamanı | `document-start` |
| Tanımlı izin | `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Harici kütüphane | Yok |
| Scriptin başlattığı ağ isteği | Yok |
| Kalıcı depolama | Yok |

## İzinler

Meta veriler `GM_addStyle` iznini tanımlar. Kaynak kodu, yönetici API'sinin kullanılamadığı durumlar için yerel bir `style` öğesi oluşturan yedek yöntem de içerir.

Script depolama, pano, indirme, alanlar arası istek veya sayfa bağlamı erişim izni tanımlamaz.

## Gizlilik ve Veri İşleme

- Script Instagram hesap verilerini toplamaz.
- Gönderi veya profil içeriğini projeye ait bir sunucuya göndermez.
- Harici API çağırmaz.
- Uzak JavaScript yüklemez.
- Yerel veya uzak ayar deposu kullanmaz.
- Eşleşen sayfada CSS sunumunu değiştirir.

Instagram'ın kendi ağ ve veri işleme faaliyetleri bu stil sayfası tarafından değiştirilmez.

## Uyumluluk

Script, meta verilerde listelenen iki Instagram web alan adıyla eşleşir. Normal web arayüzü için tasarlanmıştır ve çerçevelerde çalışmaz.

CSS, Instagram'ın mevcut sınıf adlarına, iç içe kapsayıcılarına ve article yapısına bağlıdır. Bunlar web sitesinin uygulama ayrıntılarıdır ve önceden haber verilmeksizin değişebilir.

Stil sayfası ayrıca CSS `:has()` ilişkisel seçicisini kullanır. Bu seçiciyi içeren kuralların çalışması için tarayıcının ilgili CSS desteğine sahip olması gerekir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Seçici bağımlılığı:** Instagram sınıfının yeniden adlandırılması veya kaldırılması ilgili kuralın eşleşmesini engelleyebilir.
2. **Düzen farklılıkları:** Akış, profil, gönderi ve iletişim kutusu görünümleri farklı DOM yapıları kullanabilir.
3. **Duyarlı tasarım:** İçeriği genişletmek, her ekran genişliğinde ideal bir düzen garantilemez.
4. **İçerik değişikliği yapmaz:** Script yalnızca sunumu değiştirir; gönderi veya profil verisini değiştirmez.
5. **Ayar paneli yoktur:** Mevcut sürümde kullanıcıya açık bir yapılandırma arayüzü bulunmaz.
6. **Kalıcı tercih yoktur:** Kullanıcının seçtiği düzen ayarları saklanmaz.
7. **Gelecek uyumluluğu garanti edilmez:** Instagram sınıf adlarını ve düzenini istediği zaman değiştirebilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Sayfa genişliği değişmiyor**

- Scriptin etkin olduğunu doğrulayın.
- Etkinleştirdikten sonra Instagram'ı yenileyin.
- Açık sayfanın hedeflenen düzen yapılarından birini kullanıp kullanmadığını kontrol edin.
- Instagram'ın stil sayfasında kullanılan sınıf adlarını değiştirip değiştirmediğini inceleyin.

**Bazı alanlar genişliyor, bazıları genişlemiyor**

Kurallar sitedeki her kapsayıcıyı değil, belirli seçicileri hedefler. Instagram'ın farklı sayfa türleri farklı işaretleme yapıları kullanabilir.

**Düzen gereğinden fazla geniş görünüyor**

Instagram'ın özgün genişlik sınırlarına dönmek için userscript'i devre dışı bırakın. Mevcut sürümde bölüm bazlı genişlik ayarı yoktur.

## Geliştirme Notları

Stil sayfasını güncellerken:

- Amaçlanan düzen alanına bağlı, dar kapsamlı seçicileri tercih edin.
- Seçicinin hâlâ doğru kapsayıcıyı tanımladığını doğrulayın.
- İlgisiz iletişim kutularını veya sayfa kontrollerini etkileyebilecek geniş kapsamlı kurallardan kaçının.
- `:has()` kurallarını desteklenen tarayıcılarda yeniden kontrol edin.
- Seçiciler, sayfa kapsamı veya stil davranışı değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak dosyasındaki CSS ve meta verileri açıklar. Seçicilerin her Instagram sayfa türünde veya tarayıcıda test edildiği iddiasında bulunmaz.

Kaynak kodu incelemesi, Instagram'ın güncel web sitesinde hedeflenen bütün sınıfların hâlâ kullanıldığını garanti etmez.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.1 | Stil sayfasının yüklenmesini engelleyen JavaScript sözdizimi düzeltildi. |
| 1.0.0 | Instagram akış, gönderi ve profil içerik alanlarını genişletmek için ilk belgelenmiş stil sayfası. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Instagram Akış ve Gönderi Genişletici` |
| Sürüm | `1.0.1` |
| Eşleşen adresler | `https://www.instagram.com/*`<br>`https://instagram.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `GM_addStyle` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Feed_and_Post_Expander` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Feed_and_Post_Expander/efem360-Instagram-Feed-and-Post-Expander.js` |

### Kaynakta Kullanılan Tarayıcı API'leri

Kaynak taramasında ayrıca listelenen bir tarayıcı API kalıbı bulunmadı.

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

Kaynakta sabit metin olarak tanımlanmış bir DOM seçicisi bulunmadı.

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

### Depolama ve Veri Akışı

Kaynak taramasında sabit anahtarla çağrılan bir userscript/localStorage depolama işlemi bulunmadı.

Meta veride ayrıca `@connect` izni tanımlanmamıştır. Bu durum, sayfanın kendi kaynaklarına yaptığı normal istekler hakkında tek başına hüküm vermez.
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

- [Userscript kaynak kodu](./efem360-Instagram-Feed-and-Post-Expander.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
