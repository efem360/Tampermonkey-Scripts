# Instagram Medya İndirici

**Betik:** `efem360-Instagram-Media-Downloader.js`  
**Platform:** Instagram  
**Sürüm:** 2.6.0

## Hangi sorunu çözer?

Instagram gönderilerindeki ve Reels içeriklerindeki fotoğraf ve videoları, Instagram sayfasından ayrılmadan indirmeyi kolaylaştırır. Gönderi işlem satırına indirme düğmesi ekler; Reels sayfasında bu satır bulunamazsa ekranın sağ alt bölümünde sabit bir indirme düğmesi gösterir.

## Platformda tam olarak neyi değiştirir?

- Gönderi ve Reels içeriklerinin beğenme/yorum/paylaşım kontrollerinin bulunduğu işlem satırına indirme simgesi ekler.
- Reels sayfasında uygun işlem satırı bulunamazsa sağ alt köşede yüzen indirme düğmesi oluşturur.
- Düğmeye basıldığında gönderi kısa koduyla eşleşen yakalanmış medya adresini kullanmaya çalışır.
- Yakalanmış adres bulunamazsa sayfadaki görünür video kaynağını veya uygun görselin en yüksek çözünürlüklü `srcset` adresini kullanır.
- Medya çözümlenemezse mevcut sayfa adresini panoya kopyalar.

## Nasıl çalışır?

Betik, başlangıçta sayfadaki gömülü verileri tarar. Ardından sayfanın `fetch` ve `XMLHttpRequest` yanıtlarını izleyerek JSON verilerinden gönderi kısa kodlarını, video adreslerini ve görsel adaylarını yakalar. Yakalanan medya adresleri sayfa belleğinde gönderi kısa koduyla ilişkilendirilir.

İndirme isteğinde önce bu kayıtlar kontrol edilir. Kayıt bulunamazsa ilgili gönderinin DOM ağacındaki görünür video veya görsel öğesinden adres çözülmeye çalışılır. Video için `currentSrc`, görsel için uygun olduğunda en yüksek genişlik değerine sahip `srcset` girdisi tercih edilir.

İndirme işlemi Tampermonkey'in `GM_download` API'siyle başlatılır. İndirme API'si hata verirse veya zaman aşımına uğrarsa medya adresi panoya kopyalanır ve yeni sekmede açılır. Medya adresi hiç bulunamazsa gönderi sayfasının adresi panoya kopyalanır.

## Nasıl kullanılır?

1. Betiği Tampermonkey'e ekleyin ve Instagram'ı yenileyin.
2. Bir gönderinin veya Reels içeriğinin işlem satırındaki indirme simgesine tıklayın.
3. Reels sayfasında işlem satırına düğme eklenememişse sağ alt köşedeki yüzen indirme simgesini kullanın.
4. İndirme başarısız olursa medya adresi panoya kopyalanır ve yeni sekmede açılır.
5. Medya adresi çözümlenemezse mevcut sayfanın adresi panoya kopyalanır.

## Kapsam ve sınırlamalar

- Betik `www.instagram.com` ve `instagram.com` adresleriyle eşleşir; gömülü çerçevelerde çalışmaz.
- İndirme düğmesinin eklenmesi Instagram'ın gönderi DOM yapısına ve Beğen/Like SVG etiketine bağlıdır. Instagram arayüzündeki değişiklikler düğmenin bulunmasını engelleyebilir.
- Reels için yüzen düğme yalnızca uygun işlem satırına satır içi düğme eklenemediğinde oluşturulur.
- Çoklu medya gönderilerinde yakalanan medya listesinin ilk adresi kullanılır; ekrandaki seçili slaytın her durumda otomatik seçileceği garanti edilmez.
- Ağ yanıtlarında bulunmayan veya henüz yüklenmemiş medya çözümlenemeyebilir.
- Hikâye ve profil fotoğrafı adresleri için bazı yakalama değişkenleri bulunsa da bu sürümde bunları indirmeye yönelik kullanıcı arayüzü veya indirme kontrolü yoktur.
- İndirme davranışı Tampermonkey izinlerine, tarayıcı indirme ayarlarına ve Instagram/CDN erişilebilirliğine bağlıdır.
- `unsafeWindow`, `GM_download`, `GM_openInTab` ve `GM_setClipboard` izinlerini kullanır. Instagram ve medya CDN alan adları için `@connect` izinleri tanımlıdır.
- Harici üçüncü taraf API veya uzaktan yüklenen betik kullanmaz; Instagram sayfasının kendi başlangıç verilerini ve ağ yanıtlarını izler.
- Klavye kısayolu, ayar paneli veya kalıcı kullanıcı ayarı bulunmaz.

## Kurulum ve güncelleme

Tampermonkey'in kurulu ve etkin olduğundan emin olun. Bu klasördeki `efem360-Instagram-Media-Downloader.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler metadata başlığındaki `@updateURL` adresinden alınır.

[Kaynak dosyası](./efem360-Instagram-Media-Downloader.js)
