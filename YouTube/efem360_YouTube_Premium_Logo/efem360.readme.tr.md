# YouTube Premium Logo

**Betik:** `efem360-YouTube-Premium-Logo.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

YouTube logosunun standart görünümü yerine Premium tarzında bir marka görünümü tercih edilebilir.

## Platformda tam olarak neyi değiştirir?

Oturum açmış kullanıcılar için YouTube logosunun SVG görünümünü Premium tarzında değiştirir.

## Nasıl çalışır?

Sayfa yüklendikten sonra logo SVG'sini ve oturum/avatar durumunu kontrol eder. Oturum açılmışsa SVG yolunu değiştirir; giriş bağlantısı algılanırsa işlemi uygulamaz.

## Nasıl kullanılır?

YouTube'da oturum açmışken sayfayı yenileyin. Logo otomatik değiştirilir; ayar paneli veya kısayol yoktur.

## Kapsam ve sınırlamalar

Yalnızca görsel logo değişikliğidir. Premium aboneliği, reklamsız oynatma veya hesap özellikleri sağlamaz; oturum açılmamışsa uygulanmaz.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Premium-Logo.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Premium-Logo.js)
