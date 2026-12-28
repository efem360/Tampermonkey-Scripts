# YouTube Abone Olunan Kanal Denetleyicisi

**Betik:** `YouTube-Subscribed-Channel-Tracker.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Akıştaki kanal bağlantılarının abone olunan kanallara ait olup olmadığını görsel olarak ayırt etmek zor olabilir.

## Platformda tam olarak neyi değiştirir?

Abone olunan kanalları kanal kimliği merkezli kaydeder ve YouTube'daki eşleşen kanal bağlantılarını yeşil renkle vurgular.

## Nasıl çalışır?

Abonelik kayıtlarını userscript depolamasında tutar; kanal bağlantılarını kimlik ve ad bilgileriyle eşleştirir. Gist senkronizasyonu ve dinamik sayfa takibi için gerekli işlevleri içerir.

## Nasıl kullanılır?

YouTube'da betiği etkinleştirin. İlk kayıt/eşitleme için Tampermonkey menüsündeki betik komutlarını kullanın; eşleşen kanal bağlantıları otomatik vurgulanır.

## Kapsam ve sınırlamalar

Gist erişimi ve userscript yöneticisinin API izinleri gerekebilir. Kanal kimliği önceliklidir; YouTube DOM değişiklikleri eşleşmeyi etkileyebilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `YouTube-Subscribed-Channel-Tracker.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./YouTube-Subscribed-Channel-Tracker.js)
