# Gmail Geçmiş Görüşmeleri Ara

**Betik:** `Search-Gmail-History.js`  
**Platform:** Google / Gmail

## Hangi sorunu çözer?

Bir kişiyle önceki yazışmaları bulmak için e-posta adresini elle kopyalayıp Gmail aramasına yazmak gerekir.

## Platformda tam olarak neyi değiştirir?

Gmail ve Google Contacts içindeki e-posta adreslerinin yanına, o adresle geçmiş yazışmaları aramaya yönelik mektup simgesi ekler.

## Nasıl çalışır?

Gmail/Contacts kişi öğelerini tarar. Simgeye tıklanınca ilgili adresi Gmail arama sorgusuna taşır; MutationObserver dinamik sayfa değişikliklerini izler.

## Nasıl kullanılır?

Gmail veya Google Contacts'ta bir e-posta adresinin yanındaki mektup simgesine tıklayın. Gmail, ilgili adresle eşleşen yazışmaları arar.

## Kapsam ve sınırlamalar

Google'ın kişi öğeleri ve Gmail arama yapısına bağlıdır. Arama sonuçlarının kapsamını Gmail belirler; arayüz değişiklikleri simgenin yerini etkileyebilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Search-Gmail-History.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Search-Gmail-History.js)
