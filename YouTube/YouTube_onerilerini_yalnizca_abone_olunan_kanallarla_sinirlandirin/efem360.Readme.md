# YouTube Önerilerini Abone Olunan Kanallarla Sınırla

**Script:** `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Ana sayfa ve önerilerde abone olunmayan kanallardan gelen videoları ayıklamak isteyen kullanıcıların sonuçları elle elemesi gerekir.

## What exactly changes on the platform?

YouTube akışlarını abone olunan kanallarla sınırlandırır; abonelik listesini senkronize eder ve abonelik verisini yerel userscript depolamasında tutar.

## How does it work?

Betik kanal kimliği/kanal etiketi verilerini toplar, abonelik veritabanını saklar ve sayfa kartlarını bu listeye göre filtreler. Arayüzde mod anahtarı ve abonelik eşitleme düğmesi oluşturur; yeni kartları MutationObserver ile işler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

İlk senkronizasyon için YouTube hesabının abonelik sayfalarına erişim gerekir. Kanal bilgileri arayüzde tanınabilen etiketlere bağlıdır; YouTube'un kart yapısı değişirse eşleştirme etkilenebilir.

## Source

[YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)
