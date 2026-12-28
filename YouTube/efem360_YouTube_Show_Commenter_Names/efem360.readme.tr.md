<div align="center">

# ✦ efem360 YouTube Yorumcu İsimlerini Göster

### @Handle Yerine Kanal Adını Görüntüleme

**Gerekli ad bilgisi sayfada zaten mevcutsa desteklenen yorumcu ve canlı sohbet kullanıcı etiketlerini kanal adıyla değiştirmeye çalışan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Show-Commenter-Names.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube yorumlarda ve canlı sohbette giderek daha fazla `@handle` biçimindeki kanal kullanıcı adlarını gösterir. Handle benzersiz kanal referansı olarak kullanışlıdır; ancak bazı kullanıcılar konuşma içinde kanalın görünen adını tercih eder.

efem360 YouTube Yorumcu İsimlerini Göster, desteklenen YouTube alanlarında handle yerine kanal adını göstermeye çalışır.

Script, sayfanın zaten sunduğu kanal adı bilgisine bağlıdır. Ayrı bir kanal dizini sorgulamaz ve gerekli veri bulunmadığında isim uydurmaz.

## Desteklenen Alanlar

Meta veriler şunları içerir:

- YouTube.
- YouTube Music.
- YouTube Studio.

Açıklama, desteklenen canlı sohbet bağlamlarını da belirtir. Bazı kimlik, kalıcılık ve gömülü sayfalar userscript meta verileriyle açıkça hariç tutulmuştur.

<a id="guide-features"></a>

## Temel Özellikler

- Desteklenen yorumcu ve sohbet yazarı etiketlerini algılar.
- Handle görünümünü değiştirmek için kullanılabilir kanal adı verisini kullanır.
- Sayfa yüklendikten sonra eklenen yorum ve sohbet girdilerini işler.
- MutationObserver tabanlı öğe izleme kullanır.
- Listelenen YouTube, Music ve Studio alan adlarını destekler.
- Harici kanal adı API'si gerektirmez.

## Çalışma Şekli

1. Userscript belge yapılandırmasındaki idle aşamasından sonra başlar.
2. Yeni eklenen öğeler için sayfayı gözlemler.
3. Desteklenen yazar/handle öğelerini belirler.
4. Geçerli sayfa bağlamında kanal adı bilgisinin bulunup bulunmadığını kontrol eder.
5. Kullanılabilir kanal adı bulunduğunda görüntülenen etiketi günceller.
6. Sayfa değiştikçe yeni oluşturulan yorum veya sohbet girdilerini işler.

Script yazar etiketinin görünümünü değiştirir. Kanalın gerçek handle değerini veya hesap kimliğini değiştirmez.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Desteklenen YouTube alanlarında etkinleştirin.
5. Yorum veya canlı sohbet alanını açın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Show-Commenter-Names.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `music.youtube.com`, `studio.youtube.com` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Hariç tutulanlar | Kimlik kalıcılık sayfaları, Studio frame ve YouTube embed |
| Tanımlı harici API | Yok |
| Belgelenen kalıcı depolama | Yok |

## Gizlilik ve Veri İşleme

- Script kanal veya hesap bilgisi toplamaz.
- Handle veya adları projeye ait bir sunucuya göndermez.
- Harici kanal sorgulama servisi tanımlamaz.
- Sayfada zaten bulunan bilgileri kullanır.
- Desteklenen yazar etiketlerinin görüntülenen metnini değiştirir.

## Uyumluluk

Userscript YouTube, YouTube Music ve YouTube Studio alanlarını hedefler. Belirli kimlik kalıcılık sayfalarını, Studio frame rotasını ve gömülü YouTube oynatıcılarını hariç tutar.

Seçicileri ve veri çıkarımı mevcut yorum, sohbet ve yazar DOM yapılarına bağlıdır. Yalnızca handle gösteren ve kanal adı bilgisi sunmayan bir sayfada güvenilir dönüşüm yapılamaz.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Veri kullanılabilirliği:** Kanal adı sayfada bulunmalı veya sayfanın sunduğu veriden çıkarılabilmelidir.
2. **Alan farklılıkları:** Yorumlar, canlı sohbet, Music ve Studio yazar bilgisini farklı biçimde gösterebilir.
3. **Site değişiklikleri:** YouTube yazar öğelerini, etiketleri ve DOM yapısını değiştirebilir.
4. **Yalnızca sunum:** Script kanalları yeniden adlandırmaz veya hesap kimliğini değiştirmez.
5. **Harici sorgu yoktur:** Eksik adları ayrı bir servisten getirmez.
6. **Hariç tutulan sayfalar:** Meta veriler belirli kimlik ve gömülü bağlamları kapsam dışı bırakır.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Handle görünmeye devam ediyor**

- Geçerli sayfanın desteklenen alan adlarından biri olduğunu doğrulayın.
- Sayfanın kanal görünen adını sunup sunmadığını kontrol edin.
- Scripti etkinleştirdikten sonra sayfayı yenileyin.
- YouTube'un yazar öğesi yapısını değiştirip değiştirmediğini inceleyin.

**Bazı yorumlarda kanal adı, bazılarında handle görünüyor**

Script yalnızca kullanılabilir kanal adı verisi bulunduğunda etiketi değiştirebilir. Farklı YouTube alanları farklı bilgiler sunabilir.

**Kaydırdıktan sonra adlar eski hâline dönüyor**

Sonradan eklenen içerik gözlemlenmelidir. YouTube renderer'ı değiştirirse veya yazar öğelerini farklı bir yapıda eklerse gözlemcinin güncellenmesi gerekebilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Handle ve görünen kanal adı ayrımını koruyun.
- İlgisiz metinden kanal adı çıkarsamayın.
- Desteklenen alan adı ve hariç tutma listesini yeniden kontrol edin.
- MutationObserver'ın işlenmiş etiketleri sürekli tekrar yazmadığını doğrulayın.
- Yeni alanlar veya veri kaynakları desteklendiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut meta verileri ve belgelenen davranışı açıklar. Her YouTube, Music, Studio veya canlı sohbet renderer'ında canlı doğrulama yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Desteklenen @handle etiketlerini mevcut kanal adlarıyla değiştirmek için ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yorumcu İsimlerini Göster` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://music.youtube.com/*`<br>`https://studio.youtube.com/*` |
| Hariç tutulan adresler | `https://www.youtube.com/persist_identity`<br>`https://studio.youtube.com/persist_identity`<br>`https://studio.youtube.com/ytscframe`<br>`https://www.youtube.com/embed/*` |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Show_Commenter_Names` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `fetch`

Örnek DOM seçicileri: `#author-name`, `#banner-text .bold`, `span`, `#before-content-buttons > :last-child .ytSpecButtonShapeNextButtonTextContent`, `#author-name-v2`, `#message .bold`, `#text`, `.author-text`

### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

Meta veride `@connect` izni tanımlanmamıştır.

Meta veride `@require` bağımlılığı yoktur.

### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlangıç ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa yeniden yükleme sonrasında kalıcılığı doğrulayın.
4. Harici izin ve bağımlılıkların erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde çalışmadığını doğrulayın.
6. Site güncellemelerinde seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.
## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Show-Commenter-Names.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
