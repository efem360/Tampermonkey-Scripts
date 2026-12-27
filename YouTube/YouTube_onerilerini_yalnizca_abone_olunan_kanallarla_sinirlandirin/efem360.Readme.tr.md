# YouTube Önerilerini Abone Olunan Kanallarla Sınırla

**Betik:** `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Ana sayfa ve önerilerde abone olunmayan kanallardan gelen videoları ayıklamak isteyen kullanıcıların sonuçları elle elemesi gerekir.

## Platformda tam olarak neyi değiştirir?

YouTube akışlarını abone olunan kanallarla sınırlandırır; abonelik listesini senkronize eder ve abonelik verisini yerel userscript depolamasında tutar.

## Nasıl çalışır?

Betik kanal kimliği/kanal etiketi verilerini toplar, abonelik veritabanını saklar ve sayfa kartlarını bu listeye göre filtreler. Arayüzde mod anahtarı ve abonelik eşitleme düğmesi oluşturur; yeni kartları MutationObserver ile işler.

## Nasıl kullanılır?

YouTube'da betiğin eklediği kontrol alanından abonelikleri eşitleyin. Abone olunan kanallarla sınırlama modunu açıp kapatın; senkronizasyon tamamlandığında akış filtrelenir.

## Kapsam ve sınırlamalar

İlk senkronizasyon için YouTube hesabının abonelik sayfalarına erişim gerekir. Kanal bilgileri arayüzde tanınabilen etiketlere bağlıdır; YouTube'un kart yapısı değişirse eşleştirme etkilenebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js](./YouTube-onerilerini-yalnizca-abone-olunan-kanallarla-sinirlandirin.js)
