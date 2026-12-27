# YouTube Abone Olunan Kanal Denetleyicisi

**Script:** `Youtube-Abone-Kontrolu-yap.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Abone olunan kanalları video ve kanal bağlantıları arasında görsel olarak ayırt etmek zor olabilir.

## What exactly changes on the platform?

Abone olunan kanalları kanal kimlikleri merkezli kaydeder ve YouTube arayüzündeki ilgili kanal gösterimlerini yeşil renkle vurgular.

## How does it work?

Betik abonelik kayıtlarını userscript depolamasında tutar, kanal bağlantılarını kimlik/isim bilgileriyle eşleştirir ve sayfa değişikliklerini izleyerek vurgulamayı yeniler. Gist alan adlarıyla senkronizasyon desteği için izin tanımlıdır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Youtube-Abone-Kontrolu-yap.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Senkronizasyon için Gist erişimi ve userscript yöneticisinin ilgili API izinleri gerekebilir. Kanal adının değişmesi yerine kanal kimliğine öncelik verilir; DOM değişiklikleri eşleşmeyi etkileyebilir.

## Source

[Youtube-Abone-Kontrolu-yap.js](./Youtube-Abone-Kontrolu-yap.js)
