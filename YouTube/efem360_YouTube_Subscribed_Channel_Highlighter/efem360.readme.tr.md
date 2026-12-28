# YouTube Abone Kanal Vurgulayıcı

**Betik:** `efem360-YouTube-Subscribed-Channel-Highlighter.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Akış veya arama sonuçlarındaki kanal bağlantılarının abone olunan kanallara ait olup olmadığını hemen anlamak zor olabilir.

## Platformda tam olarak neyi değiştirir?

Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre izler; eşleşen bağlantıları yeşil renkle vurgular.

## Nasıl çalışır?

Abonelik kayıtlarını userscript depolamasında saklar, Gist senkronizasyonu için izin kullanır ve YouTube DOM'undaki kanal bağlantılarını tarar.

## Nasıl kullanılır?

Abonelik kayıtlarını betiğin Tampermonkey menüsünden eşitleyin. Eşleşen kanal bağlantıları YouTube sayfasında otomatik yeşil görünür.

## Kapsam ve sınırlamalar

Gist erişimi ve userscript izinleri gerekebilir. Kanal kimliği önceliklidir; sayfada kanal verisi yoksa vurgulama yapılamaz.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Subscribed-Channel-Highlighter.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Subscribed-Channel-Highlighter.js)
