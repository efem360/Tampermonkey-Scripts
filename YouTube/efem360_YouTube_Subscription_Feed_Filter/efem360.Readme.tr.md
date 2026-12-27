# YouTube Abonelik Filtresi

**Betik:** `efem360-YouTube-Subscription-Feed-Filter.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Ana sayfa, keşfet ve izleme önerilerinde abone olunmayan kanalların videoları akışı kalabalıklaştırabilir.

## Platformda tam olarak neyi değiştirir?

Ana sayfa, öneriler ve keşfet akışlarını abonelik listesine göre filtreler; eşitleme düğmesi ve yalnızca abonelikleri gösterme modu sağlar.

## Nasıl çalışır?

Abonelik kanal verisini userscript depolamasında saklar, abonelik sayfasından eşitleme yapar ve video kartlarındaki kanal bilgilerini kayıtlarla karşılaştırır.

## Nasıl kullanılır?

YouTube'da betiğin kontrol alanından abonelikleri eşitleyin ve filtre modunu açın. Normal akış için modu kapatın.

## Kapsam ve sınırlamalar

İlk eşitleme için YouTube hesabının aboneliklerine erişim gerekir. Kanal verisi bulunmayan kartlar doğru sınıflandırılamayabilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Subscription-Feed-Filter.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Subscription-Feed-Filter.js)
