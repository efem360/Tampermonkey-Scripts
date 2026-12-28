<div align="center">

# ✦ efem360 WhatsApp Kayıtsız Kişilere Mesaj Gönder

### Numarayı Rehbere Kaydetmeden WhatsApp Sohbeti Başlatma

**Telefon rehberine eklemeden, elle girilen bir numara için WhatsApp Web üzerinde sohbet açan küçük bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-WhatsApp%20Web-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://web.whatsapp.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-2.2.0-2563EB?style=for-the-badge)](./efem360-WhatsApp-Message-Unsaved-Contacts.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Teknik Uygulama](#guide-implementation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

WhatsApp Web'de normalde kişi listesinden veya doğrudan telefon numarası sohbet bağlantısı üzerinden konuşma başlatılır. Bu userscript, sohbet listesi gezinme alanına küçük bir kontrol ekler. Kullanıcı buraya telefon numarasını girerek numarayı önce rehbere kaydetmeden ilgili sohbeti açabilir.

Script yalnızca sohbeti açar. Otomatik olarak mesaj oluşturmaz veya göndermez.

<a id="guide-features"></a>

## Temel Özellikler

- WhatsApp Web sohbet listesi gezinme alanına telefon simgeli düğme ekler.
- Düğmeye tıklandığında kompakt telefon numarası giriş alanı açar.
- Girilen numaradaki rakam dışı karakterleri temizler.
- 7–15 rakam aralığını gerektiren temel uzunluk kontrolü yapar.
- Enter tuşuna basıldığında sohbeti açar.
- Escape veya giriş alanının dışına tıklama ile alanı kapatır.
- WhatsApp arayüzü yeniden oluşturulursa düğmeyi geri eklemek için MutationObserver kullanır.
- Giriş alanını düğmeye ve kullanılabilir ekran alanına göre konumlandırır.

## Kullanıcı Arayüzündeki Konum

Script sohbet listesi başlığını ve gezinme alt bölümünü arar:

- `header[data-testid="chatlist-header"]`
- `[data-testid="navbar-footer-section"]`

Kontrolü, mevcut Medya kontrolünün bulunduğu gezinme alanına yakın bir yere ekler.

Giriş alanı düğmenin yanında bir katman olarak konumlandırılır. Yatay konumu, görünür kalması için kullanılabilir ekran alanına göre ayarlanır.

Sayfa yeniden çizildiğinde yinelenen kontrol oluşmasını önlemek için script kendine ait öğe kimlikleri kullanır.

## Numara İşleme

Giriş değeri rakam olmayan karakterler kaldırılarak normalleştirilir.

Ardından temel uzunluk kontrolü yapılır. 7 rakamdan az veya 15 rakamdan fazla değerler bu kontrolden geçmez.

Kullanıcı uluslararası ülke kodunu da girmelidir. Örnek:

`905551234567`

Script tarayıcı dilinden, SIM karttan veya WhatsApp hesabından ülke kodu tahmin etmez.

Bu yalnızca temel biçim kontrolüdür. Numaranın gerçekten tahsis edildiğini, aktif olduğunu veya WhatsApp'a kayıtlı olduğunu doğrulamaz.

## Sohbet Gezinmesi

Doğrulamadan sonra script WhatsApp Web'in telefon numarasıyla sohbet başlatma URL biçimine yönlendirir:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

Numara `phone` sorgu parametresine yerleştirilir.

Bu gezinme, WhatsApp Web'den girilen numara için sohbet akışını açmasını ister. Sohbetin açılıp açılamayacağına WhatsApp karar verir.

### Önemli: Otomatik Mesaj Göndermez

Userscript otomatik olarak mesaj göndermez. Gönder düğmesine tıklamaz, mesaj metni yazmaz veya WhatsApp'ın normal sohbet arayüzünü atlamaz.

Mesaj oluşturma ve gönderme işlemi kullanıcının kontrolündedir.

## Kullanım

1. WhatsApp Web'i açın ve oturum açın.
2. Sohbet listesi gezinme alanındaki telefon simgesini bulun.
3. Numara girişini açmak için simgeye tıklayın.
4. Telefon numarasını ülke koduyla birlikte girin.
5. Sohbeti açmak için Enter tuşuna basın.
6. WhatsApp'ın normal sohbet arayüzünde devam edin.

Yönlendirme yapmadan giriş alanını kapatmak için Escape tuşunu kullanabilir veya alanın dışına tıklayabilirsiniz.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. WhatsApp Web'i açın veya yenileyin.

[Userscript kaynak kodunu aç / kur](./efem360-WhatsApp-Message-Unsaved-Contacts.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://web.whatsapp.com/*` |
| Sürüm | `2.2.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Çerçeve davranışı | `@noframes` |
| Harici kütüphane | Yok |
| Harici ağ API'si | Yok |
| Kalıcı depolama | Yok |

<a id="guide-implementation"></a>

## Teknik Uygulama

Script düğmesini, giriş kapsayıcısını ve stil sayfasını yerel DOM API'leriyle oluşturur.

WhatsApp Web belgesini arayüz değişiklikleri için izler. WhatsApp ilgili gezinme alanını kaldırır veya yeniden oluşturursa gözlemci yeni yapıyı algılayarak düğmenin geri eklenmesini sağlar.

Script ayrı bir telefon numarası sorgulama servisi çağırmaz. Sohbet başlatma URL'sini doğrudan WhatsApp Web işler.

## Gizlilik ve Veri İşleme

- Telefon numarası kullanıcı tarafından girilir.
- Script numarayı projeye ait bir sunucuya yüklemez.
- Kişi listesi veya telefon numarası geçmişi saklamaz.
- Cihazın adres defterine erişmez.
- Otomatik mesaj göndermez.
- Girilen numara WhatsApp Web gezinme URL'sine eklenir.

Sohbet isteğini WhatsApp kendi hizmet davranışı ve gizlilik politikası kapsamında işler.

## Uyumluluk

Script `web.whatsapp.com` adresindeki WhatsApp Web'i hedefler. Mevcut sohbet listesi başlığı ve gezinme alt bölümünün seçicilerine bağlıdır.

WhatsApp Web dinamik bir tek sayfa uygulamasıdır. Test kimlikleri, erişilebilirlik etiketleri veya gezinme düzenindeki değişiklikler düğmenin yerleşimini etkileyebilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Ülke kodu gereklidir:** Kullanıcı uluslararası arama kodunu girmelidir.
2. **Yalnızca temel doğrulama:** 7–15 rakam uzunluk kontrolü numaranın geçerli veya kayıtlı olduğunu kanıtlamaz.
3. **Kişi sorgulaması yoktur:** Script adres defterini sorgulamaz veya numaranın kayıtlı olup olmadığını belirlemez.
4. **Otomatik mesaj yoktur:** Yalnızca sohbet akışını açar; mesaj gönderme manuel işlemdir.
5. **WhatsApp bağımlılığı:** Girilen numaranın açılıp açılamayacağına WhatsApp karar verir.
6. **DOM bağımlılığı:** Gezinme seçicilerindeki değişiklikler düğme eklenmesini engelleyebilir.
7. **Kalıcı ayar yoktur:** Script telefon numaralarını veya kullanıcı tercihlerini saklamaz.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Telefon düğmesi görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- WhatsApp Web'i yenileyin.
- Sohbet listesi başlığı ve gezinme alt bölümünün bulunduğunu kontrol edin.
- WhatsApp'ın ilgili `data-testid` niteliklerini değiştirip değiştirmediğini inceleyin.

**Sohbet açılmıyor**

- Ülke kodunu ekleyin.
- Hedef numaraya ait olmayan dahili veya fazla rakamları kaldırın.
- Numaranın temel uzunluk kontrolünü geçtiğini doğrulayın.
- WhatsApp Web'in yüklenmesini ve yönlendirmeyi işlemesini bekleyin.

**Numara WhatsApp'a kayıtlı değil**

Userscript bir numarayı WhatsApp'a kaydedemez. Yalnızca sohbet başlatma akışını açar; numaranın kullanılabilir olup olmadığına WhatsApp karar verir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Sohbet açma ve mesaj gönderme ayrımını koruyun.
- Numara normalleştirme ve doğrulama davranışını belgelerde güncel tutun.
- WhatsApp arayüzü değiştiğinde sohbet listesi başlığını ve düğme yerleşim noktasını yeniden kontrol edin.
- Giriş alanının çevresindeki arayüzün arkasında kalmadığını doğrulayın.
- Açıkça istenip belgelenmedikçe telefon numarası depolaması eklemeyin.

## Doğrulama Durumu

Bu belge mevcut kaynak davranışını ve meta verileri açıklar. Her telefon numarası, WhatsApp hesap durumu veya tarayıcı düzeninin canlı ortamda test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.2.0 | Gezinme düğmesi, telefon girişi, temel numara doğrulaması, sohbet URL yönlendirmesi ve dinamik arayüz yenileme desteğini içeren mevcut belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Ayrıntılı Çalışma Zamanı ve Entegrasyon Başvurusu

### Desteklenen Sayfa ve Çalıştırma

Userscript `https://web.whatsapp.com/*` adresiyle eşleşir, `document-idle` aşamasında çalışır ve `@noframes` kullanır. `@grant none` tanımlıdır; `@connect` ana makinesi yoktur ve ayrı bir telefon numarası sorgulama servisi kullanılmaz.

### Arayüz Yerleşimi

Script sohbet listesi başlığını `header[data-testid="chatlist-header"]`, gezinme alt bölümünü ise `[data-testid="navbar-footer-section"]` seçicisiyle bulur. Telefon kontrolünü mevcut Medya kontrolünün yakınındaki sohbet listesi gezinme alanına yerleştirir.

Düğme, giriş kapsayıcısı ve stil sayfası kendilerine ait kimlikler kullanır:

- `efem360-unsaved-contact-button`
- `efem360-unsaved-contact-input`
- `efem360-unsaved-contact-wrapper`
- `efem360-unsaved-contact-style`

Bu kimlikler, WhatsApp gezinme arayüzünü yeniden oluşturduğunda scriptin kendi öğelerini tanımasını ve yinelenen kontroller eklenmesini önlemesini sağlar.

### Numara Doğrulama ve Normalleştirme

Girişte rakam olmayan tüm karakterler kaldırılır. Ortaya çıkan değer 7 ile 15 rakam arasında olmalıdır. Script ülke arama kodunu tahmin etmez; kullanıcının bu kodu açıkça girmesi gerekir.

Bu kontrol yalnızca uzunluk ve rakam normalleştirmesi yapar. Ülkenin numaralandırma planını doğrulamaz, numaranın tahsis edilmiş olduğunu teyit etmez ve numaranın WhatsApp'a kayıtlı olup olmadığını belirlemez.

### Sohbet Başlatma Yönlendirmesi

Yerel doğrulama başarılı olduktan sonra script normalleştirilmiş numarayı `phone` parametresine yerleştirerek WhatsApp Web sohbet başlatma URL'sini oluşturur:

`https://web.whatsapp.com/send/?phone=NUMBER&text&type=phone_number&app_absent=0`

Bu yönlendirmeyi WhatsApp Web alır ve işler. Userscript üçüncü taraf telefon numarası veritabanı sorgulamaz ve numarayı cihazın adres defterine eklemez.

### Etkileşim ve Konumlandırma

Giriş alanı telefon düğmesiyle açılır, Enter ile gönderilir ve Escape veya dış alana tıklama ile kapatılır. Konumu düğmeye ve kullanılabilir ekran alanına göre hesaplanır; böylece giriş alanının komşu WhatsApp panellerinin arkasında kalması önlenir.

Bir `MutationObserver`, WhatsApp gezinme arayüzündeki değişiklikleri izler. İlgili başlık veya alt bölüm yeniden oluşturulursa kontrolün geri eklenmesini sağlar.

### Gizlilik ve Veri Akışı

| Veri veya işlem | Davranış |
|---|---|
| Telefon numarası girişi | Kullanıcı tarafından elle girilir |
| Normalleştirme | Sayfa içinde yerel olarak yapılır |
| Numara depolama | Kalıcı numara geçmişi tutulmaz |
| Adres defteri erişimi | İstenmez |
| Üçüncü taraf sorgulama | Yok |
| Yönlendirme | Numara WhatsApp Web sohbet başlatma URL'sine eklenir |
| Mesaj gönderimi | Userscript tarafından yapılmaz |

Numara, istenen sohbet yönlendirmesinin parçası olarak WhatsApp'a gönderilir. Hesap, numara ve erişilebilirlik kontrollerini WhatsApp kendi tarafında gerçekleştirir.

### Manuel Regresyon Kontrol Listesi

1. Düğmenin sohbet listesi gezinme alanında göründüğünü doğrulayın.
2. Telefon düğmesiyle giriş alanını açıp kapatın.
3. Boşluk, artı işareti, parantez ve tirelerin girişten temizlendiğini doğrulayın.
4. 7 rakamdan kısa veya 15 rakamdan uzun değerlerin reddedildiğini kontrol edin.
5. Ülke kodunun otomatik tahmin edilmediğini veya eklenmediğini doğrulayın.
6. Enter tuşuna basıp hedef numaranın sohbet başlatma URL'sine yerleştirildiğini kontrol edin.
7. Escape ve dış alana tıklama ile girişin kapandığını doğrulayın.
8. Ekran boyutunu değiştirip giriş alanının görünür kaldığını kontrol edin.
9. Sohbetler arasında geçiş yapıp düğmenin yinelenmeden geri geldiğini doğrulayın.
10. Otomatik olarak mesaj oluşturulmadığını veya gönderilmediğini doğrulayın.

Bunlar önerilen regresyon kontrolleridir; tüm WhatsApp düzenlerinin veya telefon numarası durumlarının canlı ortamda test edildiği iddiası değildir.

### Bakım Notları

WhatsApp sohbet listesi gezinme alanını değiştirdiğinde başlık ve alt bölüm seçicilerini ve Medya kontrolünün yanındaki ekleme noktasını yeniden kontrol edin. Numara uzunluğu kuralını, uluslararası ülke kodu gereksinimini ve sohbet başlatma URL'sini aynı belgede güncel tutun. Scripti mesaj gönderici olarak tanımlamayın: sorumluluğu yalnızca sohbet akışını açmaktır.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-WhatsApp-Message-Unsaved-Contacts.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 WhatsApp Kayıtsız Kişilere Mesaj Gönder` |
| Sürüm | `2.2.0` |
| Eşleşen adresler | `https://web.whatsapp.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/WhatsApp/efem360_Message_Unsaved_Contacts` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Message_Unsaved_Contacts/efem360-WhatsApp-Message-Unsaved-Contacts.js` |

