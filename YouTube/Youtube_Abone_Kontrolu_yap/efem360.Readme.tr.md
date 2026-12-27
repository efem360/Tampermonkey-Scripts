# YouTube Abone Olunan Kanal Denetleyicisi

**Betik:** `Youtube-Abone-Kontrolu-yap.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Abone olunan kanalları video ve kanal bağlantıları arasında görsel olarak ayırt etmek zor olabilir.

## Platformda tam olarak neyi değiştirir?

Abone olunan kanalları kanal kimlikleri merkezli kaydeder ve YouTube arayüzündeki ilgili kanal gösterimlerini yeşil renkle vurgular.

## Nasıl çalışır?

Betik abonelik kayıtlarını userscript depolamasında tutar, kanal bağlantılarını kimlik/isim bilgileriyle eşleştirir ve sayfa değişikliklerini izleyerek vurgulamayı yeniler. Gist alan adlarıyla senkronizasyon desteği için izin tanımlıdır.

## Nasıl kullanılır?

YouTube'da betiği etkinleştirin; abonelik kayıtlarının oluşturulması/eşitlenmesi için Tampermonkey menüsündeki ilgili komutları kullanın. Eşleşen kanal bağlantıları otomatik olarak yeşil görünür.

## Kapsam ve sınırlamalar

Senkronizasyon için Gist erişimi ve userscript yöneticisinin ilgili API izinleri gerekebilir. Kanal adının değişmesi yerine kanal kimliğine öncelik verilir; DOM değişiklikleri eşleşmeyi etkileyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Youtube-Abone-Kontrolu-yap.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Youtube-Abone-Kontrolu-yap.js](./Youtube-Abone-Kontrolu-yap.js)
