# YouTube Premium Logo

**Script:** `efem360-YouTube-Premium-Logo.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube logosunun standart görünümü yerine Premium tarzında bir marka görünümü kullanmak isteyenler için arayüz özelleştirmesi gerekir.

## What exactly changes on the platform?

Oturum açmış kullanıcılar için YouTube logosunun SVG görünümünü Premium tarzında değiştirir.

## How does it work?

Sayfa yüklendikten sonra logo SVG'sini ve oturum/avatar durumunu kontrol eder. Oturum açılmış görünüyorsa logo SVG yolunu değiştirir; giriş bağlantısı tespit edilirse işlemi uygulamaz.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Premium-Logo.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Yalnızca görsel logo değişikliğidir; YouTube Premium aboneliği, reklamsız oynatma veya Premium hesap özellikleri sağlamaz. Oturum açılmamışsa uygulanmaz.

## Source

[efem360-YouTube-Premium-Logo.js](./efem360-YouTube-Premium-Logo.js)
