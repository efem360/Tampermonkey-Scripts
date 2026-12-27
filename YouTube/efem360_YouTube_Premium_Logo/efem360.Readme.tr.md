# YouTube Premium Logo

**Betik:** `efem360-YouTube-Premium-Logo.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube logosunun standart görünümü yerine Premium tarzında bir marka görünümü kullanmak isteyenler için arayüz özelleştirmesi gerekir.

## Platformda tam olarak neyi değiştirir?

Oturum açmış kullanıcılar için YouTube logosunun SVG görünümünü Premium tarzında değiştirir.

## Nasıl çalışır?

Sayfa yüklendikten sonra logo SVG'sini ve oturum/avatar durumunu kontrol eder. Oturum açılmış görünüyorsa logo SVG yolunu değiştirir; giriş bağlantısı tespit edilirse işlemi uygulamaz.

## Nasıl kullanılır?

YouTube'da oturum açmış durumdayken sayfayı yenileyin. Logo otomatik değiştirilir; ayar paneli veya kısayol yoktur.

## Kapsam ve sınırlamalar

Yalnızca görsel logo değişikliğidir; YouTube Premium aboneliği, reklamsız oynatma veya Premium hesap özellikleri sağlamaz. Oturum açılmamışsa uygulanmaz.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Premium-Logo.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Premium-Logo.js](./efem360-YouTube-Premium-Logo.js)
