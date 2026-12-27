# YouTube Abonelik Filtresi

**Script:** `efem360-YouTube-Abonelik-Filtresi.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Ana sayfa, keşfet ve önerilerde abone olunmayan kanalların içerikleri yoğunluk oluşturabilir.

## What exactly changes on the platform?

Ana sayfa, izleme önerileri ve keşfet akışlarını abonelik listesine göre filtreler; abonelikleri eşitleme ve yalnızca abonelikleri gösterme modu sağlar.

## How does it work?

Kanal verilerini userscript depolamasında saklar; abonelik sayfasından veri eşitleyip video kartlarındaki kanal bilgilerini kayıtlarla karşılaştırır. Arayüzde filtre modu ve eşitleme düğmesi oluşturur.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Abonelik-Filtresi.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

İlk eşitleme için YouTube hesabının aboneliklerine erişim gerekir. Kanal bilgisi bulunmayan veya YouTube'un yeni kart düzenini kullanan öğeler doğru sınıflandırılamayabilir.

## Source

[efem360-YouTube-Abonelik-Filtresi.js](./efem360-YouTube-Abonelik-Filtresi.js)
