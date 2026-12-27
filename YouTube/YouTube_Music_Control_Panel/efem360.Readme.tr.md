# YouTube Music Kontrol Merkezi 7.0

**Betik:** `Youtube-Music-Control-paneli.js`  
**Platform:** YouTube Music

## Hangi sorunu çözer?

YouTube Music'te ses, görünüm ve oynatma davranışlarını tek yerden ayarlamak için yerleşik kontroller sınırlıdır.

## Platformda tam olarak neyi değiştirir?

Yüzen panel; tema seçenekleri, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve IndexedDB tabanlı yerel ses önbelleği sunar.

## Nasıl çalışır?

Tercihleri `ytm-pro4-*` anahtarlarıyla localStorage'da, önbellek verisini IndexedDB'de saklar. YouTube Music oynatıcısına ve dinamik arayüz öğelerine müdahale eder.

## Nasıl kullanılır?

music.youtube.com'u açın ve yüzen panelden tema, EQ, tekrar, önbellek ve oynatma seçeneklerini yönetin.

## Kapsam ve sınırlamalar

IndexedDB yerel disk alanı kullanır. Web Audio, ses akışı, reklam atlama ve otomatik duraklatma davranışları tarayıcıya ve YouTube Music'in güncel altyapısına bağlıdır.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Youtube-Music-Control-paneli.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Youtube-Music-Control-paneli.js)
