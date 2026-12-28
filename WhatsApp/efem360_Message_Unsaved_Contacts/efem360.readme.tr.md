<div align="center">

# ✦ efem360 WhatsApp Kayıtsız Kişilere Mesaj Gönder

### Numarayı Rehbere Kaydetmeden WhatsApp Sohbeti Başlatma

**Telefon rehberine eklemeden, elle girilen bir numara için WhatsApp Web üzerinde sohbet açan küçük bir userscript.**

[![Platform](https://img.shields.io/badge/Platform-WhatsApp%20Web-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://web.whatsapp.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-2.2.0-2563EB?style=for-the-badge)](./efem360-WhatsApp-Message-Unsaved-Contacts.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

</div>

---

## Genel Bakış

WhatsApp Web'de normalde kişi listesinden veya doğrudan telefon numarası sohbet bağlantısı üzerinden konuşma başlatılır. Bu userscript, sohbet listesi gezinme alanına küçük bir kontrol ekler. Kullanıcı buraya telefon numarasını girerek numarayı önce rehbere kaydetmeden ilgili sohbeti açabilir.

Script yalnızca sohbeti açar. Otomatik olarak mesaj oluşturmaz veya göndermez.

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

## Sınırlamalar

1. **Ülke kodu gereklidir:** Kullanıcı uluslararası arama kodunu girmelidir.
2. **Yalnızca temel doğrulama:** 7–15 rakam uzunluk kontrolü numaranın geçerli veya kayıtlı olduğunu kanıtlamaz.
3. **Kişi sorgulaması yoktur:** Script adres defterini sorgulamaz veya numaranın kayıtlı olup olmadığını belirlemez.
4. **Otomatik mesaj yoktur:** Yalnızca sohbet akışını açar; mesaj gönderme manuel işlemdir.
5. **WhatsApp bağımlılığı:** Girilen numaranın açılıp açılamayacağına WhatsApp karar verir.
6. **DOM bağımlılığı:** Gezinme seçicilerindeki değişiklikler düğme eklenmesini engelleyebilir.
7. **Kalıcı ayar yoktur:** Script telefon numaralarını veya kullanıcı tercihlerini saklamaz.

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

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-WhatsApp-Message-Unsaved-Contacts.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
