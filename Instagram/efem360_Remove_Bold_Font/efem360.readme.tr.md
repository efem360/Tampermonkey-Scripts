<div align="center">

# ✦ efem360 Instagram Kalın Yazı Kaldırma

### Instagram Arayüzündeki Kalın Yazıları Normalleştirme

**Instagram'da hedeflenen metin öğelerinin yazı kalınlığını normal seviyeye getiren hafif bir CSS userscript'i.**

[![Platform](https://img.shields.io/badge/Platform-Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-Instagram-Remove-Bold-Font.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

</div>

---

## Genel Bakış

Instagram; isimleri, başlıkları, etiketleri ve belirli arayüz öğelerini ayırt etmek için kalın yazı ağırlıkları kullanır. Bu userscript, hedeflenen öğelerin yazı kalınlığını `400` seviyesine getiren geniş kapsamlı bir CSS kuralı uygular.

Bu değişiklik görsel biçimlendirme ile sınırlıdır. Metni yeniden yazmaz, sayfa yapısını değiştirmez ve hesap verilerine müdahale etmez.

## Değiştirilen Öğeler

Eklenen stil sayfası aşağıdaki gruplara şu kuralı uygular:

`font-weight: 400 !important`

- `article` öğelerinin bütün alt öğeleri.
- `main` öğelerinin bütün alt öğeleri.
- `role="dialog"` niteliğine sahip öğelerin bütün alt öğeleri.
- Sayfanın tamamındaki `b` öğeleri.
- Sayfanın tamamındaki `strong` öğeleri.

`!important` bildirimi, Instagram'ın kendi stil sayfalarında tanımlanan birçok yazı kalınlığı kuralını geçersiz kılmak için kullanılır.

## Görsel Etki Alanı

Seçiciler bilinçli olarak geniş tutulduğu için etki yalnızca gönderi açıklamalarıyla sınırlı değildir. Şunları da etkileyebilir:

- Kullanıcı adları.
- Başlıklar.
- Düğme etiketleri.
- İletişim kutusu metinleri.
- Yorum metinleri.
- Hedeflenen kapsayıcılar içindeki diğer kalın öğeler.

Sonuç daha tutarlı bir yazı kalınlığıdır; ancak Instagram'ın özellikle vurguladığı bazı öğeler görsel ayırt ediciliğini kaybedebilir.

## Çalışma Şekli

1. Userscript `document-start` zamanında başlar.
2. CSS stil sayfasını tanımlar.
3. Tampermonkey `GM_addStyle` fonksiyonunun kullanılabilir olup olmadığını kontrol eder.
4. Kullanılabiliyorsa CSS'i bu API üzerinden ekler.
5. Aksi durumda bir `style` öğesi oluşturup belgeye ekler.
6. Tarayıcı, sonradan eklenen eşleşen öğeler dâhil olmak üzere kuralları otomatik uygular.

CSS seçicileri yeni eklenen eşleşen öğelere de otomatik uygulandığından scriptin MutationObserver kullanması gerekmez.

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Instagram için etkinleştirin.
5. Instagram sayfasını yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-Instagram-Remove-Bold-Font.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `https://www.instagram.com/*`, `https://instagram.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| Tanımlı izin | `GM_addStyle` |
| Çerçeve davranışı | `@noframes` |
| Harici kütüphane | Yok |
| Scriptin başlattığı ağ isteği | Yok |
| Kalıcı depolama | Yok |

## İzinler ve Gizlilik

Userscript `GM_addStyle` iznini tanımlar ve yerel style öğesi kullanan bir yedek yöntem içerir.

Şu izinleri tanımlamaz:

- Alanlar arası istek.
- Sayfa bağlamında ağ isteği yakalama.
- Pano erişimi.
- Dosya indirme.
- Kalıcı userscript depolaması.

Script Instagram hesap bilgilerini toplamaz, iletmez veya saklamaz. Tek işlemi eşleşen Instagram sayfalarına CSS eklemektir.

## Uyumluluk

Script, meta verilerinde tanımlanan standart Instagram web alan adlarıyla eşleşir ve çerçevelerde çalışmaz.

Kurallar yaygın anlamsal HTML öğelerine ve Instagram'ın mevcut sayfa yapısına bağlıdır. Instagram içeriği hedeflenen kapsayıcıların dışına taşırsa görsel etki değişebilir.

## Sınırlamalar

1. **Geniş seçiciler:** Kurallar yalnızca aşırı kalın görünen metinleri değil, seçili kapsayıcıların bütün alt öğelerini etkiler.
2. **Genel anlamsal seçiciler:** `b` ve `strong` öğeleri ana kapsayıcıların dışında da hedeflenir.
3. **Yalnızca görsel davranış:** Script gerçek metni veya hesap verisini değiştirmez.
4. **Yapılandırma yoktur:** Mevcut sürümde bölüm bazlı istisna veya ayar paneli bulunmaz.
5. **Kalıcı durum yoktur:** Kullanıcı tercihi saklanmaz.
6. **Site değişiklikleri:** DOM yapısındaki değişiklikler seçicilerin etki alanını değiştirebilir.
7. **Erişilebilirlik ve hiyerarşi:** Bilinçli olarak kalın gösterilen öğelerin normalleştirilmesi görsel vurguyu azaltabilir.

## Sorun Giderme

**Kalın yazılar hâlâ görünüyor**

- Userscript'in etkin olduğunu doğrulayın.
- Instagram sayfasını yenileyin.
- Öğenin hedeflenen kapsayıcılardan birinin içinde veya `b`/`strong` öğesi olup olmadığını inceleyin.
- Başka bir stil sayfasının veya tarayıcı eklentisinin eklenen kuralı geçersiz kılıp kılmadığını kontrol edin.

**Bazı etiketler gereğinden ince görünüyor**

Bu durum geniş seçicilerin kapsadığı öğeler için beklenen sonuçtur. Instagram'ın özgün yazı kalınlığına dönmek için userscript'i devre dışı bırakın. Mevcut sürüm öğe bazlı kontrol sunmaz.

## Geliştirme Notları

Scripti güncellerken:

- Seçici kapsamını açık tutun.
- Başlık, isim, düğme ve iletişim kutusu metinleri üzerindeki görsel etkiyi dikkate alın.
- Yalnızca CSS özelliği için ağ veya depolama izni eklemeyin.
- `GM_addStyle` kullanılamadığında yedek yöntemi doğrulayın.
- Hedef seçiciler veya stil davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut CSS ve meta verileri açıklar. Her Instagram sayfasında veya tarayıcı yapılandırmasında canlı test yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Hedeflenen metinleri 400 yazı kalınlığına getiren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-Instagram-Remove-Bold-Font.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
