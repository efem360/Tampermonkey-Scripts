# Google Görseller Hızlı Görüntüleyici

**Betik:** `Google-Images-Quick-View-Button.js`  
**Platform:** Google / Gmail

## Hangi sorunu çözer?

Görsel arama sonuçlarında orijinal görseli açmak için her kartın menüsünü kullanmak zaman alır.

## Platformda tam olarak neyi değiştirir?

Google Görseller sonuçlarına hızlı görüntüleme düğmeleri ekler ve seçilen görselin orijinal adresini açmayı kolaylaştırır.

## Nasıl çalışır?

Sonuç kartlarını tarar, görsel bağlantısından bir düğme oluşturur ve yeni eklenen kartları da izler. Kaynakta F1 tuşunu dinleyen bir klavye işleyicisi bulunur.

## Nasıl kullanılır?

Google'da Görseller araması yapın. Sonuç kartında eklenen hızlı görüntüleme kontrolünü kullanın; F1 tuşu da betiğin klavye işleyicisine bağlıdır.

## Kapsam ve sınırlamalar

Google'ın sonuç kartı DOM yapısına ve görsel bağlantılarına bağlıdır. Google arayüzü değişirse düğme veya hedef bağlantı bulunamayabilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Google-Images-Quick-View-Button.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Google-Images-Quick-View-Button.js)
