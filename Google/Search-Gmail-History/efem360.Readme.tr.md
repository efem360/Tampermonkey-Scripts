# Gmail Geçmiş Görüşmeleri Ara

**Betik:** `Search-Gmail-History.js`  
**Platform:** Google / Gmail  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Bir kişiyle daha önce yapılan yazışmaları bulmak için Gmail'de adresi kopyalayıp arama alanına elle yazmak gerekir.

## Platformda tam olarak neyi değiştirir?

Gmail kişi/e-posta arayüzünde e-posta adresinin yanına geçmiş yazışmaları aramaya yönelik bir mektup simgesi ekler.

## Nasıl çalışır?

Gmail ve Google Contacts sayfalarındaki kişi/e-posta öğelerini izler. Simgeye tıklandığında ilgili adresi Gmail aramasına taşıyan arama akışını başlatır; dinamik sayfa değişikliklerini MutationObserver ile takip eder.

## Nasıl kullanılır?

Gmail veya Google Contacts'ta bir e-posta adresinin yanındaki mektup simgesine tıklayın. Açılan Gmail araması ilgili adresin geçmiş yazışmalarını listeler.

## Kapsam ve sınırlamalar

Gmail/Contacts arayüzünün tanınan kişi öğelerine bağlıdır. Google sayfa yapısı değişirse simge görünmeyebilir. Gmail arama sonuçlarının kapsamını Google belirler.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Search-Gmail-History.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Search-Gmail-History.js](./Search-Gmail-History.js)
