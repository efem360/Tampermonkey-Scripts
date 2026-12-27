# YouTube Önerilerini Abone Olunan Kanallarla Sınırla

**Betik:** `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Ana sayfa ve önerilerde abone olunmayan kanallardan gelen videoları elle ayıklamak gerekir.

## Platformda tam olarak neyi değiştirir?

YouTube akışlarını abone olunan kanallarla sınırlandırır; abonelikleri eşitlemek için kontrol ve yalnızca abonelikleri gösterme modu sunar.

## Nasıl çalışır?

Kanal kayıtlarını userscript depolamasında tutar, sayfadaki video kartlarının kanal bilgisini bu kayıtlarla karşılaştırır ve yeni kartları MutationObserver ile işler.

## Nasıl kullanılır?

YouTube'da betiğin eklediği kontrol alanından abonelikleri eşitleyin ve yalnızca abone olunan kanalları gösterme modunu açın. Normal akışa dönmek için modu kapatın.

## Kapsam ve sınırlamalar

İlk eşitleme için hesabınızın abonelik sayfasına erişim gerekir. Kanal bilgisi bulunmayan veya YouTube'un yeni kart yapısını kullanan öğeler sınıflandırılamayabilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)
