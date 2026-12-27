# YouTube Abone Kanal Vurgulayıcı

**Betik:** `efem360-YouTube-Abone-Kanal-Vurgulayici.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Akıştaki veya arama sonuçlarındaki kanal bağlantılarının abone olunan kanallara ait olup olmadığını hızlıca anlamak zordur.

## Platformda tam olarak neyi değiştirir?

Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre takip eder; eşleşen kanal bağlantılarını yeşil renkle vurgular.

## Nasıl çalışır?

Abonelik kayıtlarını userscript depolamasında tutar, kanal verisini Gist üzerinden eşitleme yeteneği için izin kullanır ve YouTube DOM'undaki kanal bağlantılarını sürekli tarar.

## Nasıl kullanılır?

Kurulumdan sonra YouTube'da abonelik kayıtlarının senkronizasyonunu betiğin Tampermonkey menüsünden başlatın. Eşleşen kanallar sayfa içinde otomatik vurgulanır.

## Kapsam ve sınırlamalar

Gist senkronizasyonu için ilgili erişim/izinler gerekir. Vurgulama, kanal kimliği veya arayüzde bulunan kanal bilgisine bağlıdır; YouTube arayüz değişiklikleri eşleşmeyi etkileyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Abone-Kanal-Vurgulayici.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Abone-Kanal-Vurgulayici.js](./efem360-YouTube-Abone-Kanal-Vurgulayici.js)
