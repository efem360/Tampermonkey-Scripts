# YouTube Abone Kanal Vurgulayıcı

**Script:** `efem360-YouTube-Abone-Kanal-Vurgulayici.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Akıştaki veya arama sonuçlarındaki kanal bağlantılarının abone olunan kanallara ait olup olmadığını hızlıca anlamak zordur.

## What exactly changes on the platform?

Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre takip eder; eşleşen kanal bağlantılarını yeşil renkle vurgular.

## How does it work?

Abonelik kayıtlarını userscript depolamasında tutar, kanal verisini Gist üzerinden eşitleme yeteneği için izin kullanır ve YouTube DOM'undaki kanal bağlantılarını sürekli tarar.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Abone-Kanal-Vurgulayici.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Gist senkronizasyonu için ilgili erişim/izinler gerekir. Vurgulama, kanal kimliği veya arayüzde bulunan kanal bilgisine bağlıdır; YouTube arayüz değişiklikleri eşleşmeyi etkileyebilir.

## Source

[efem360-YouTube-Abone-Kanal-Vurgulayici.js](./efem360-YouTube-Abone-Kanal-Vurgulayici.js)
