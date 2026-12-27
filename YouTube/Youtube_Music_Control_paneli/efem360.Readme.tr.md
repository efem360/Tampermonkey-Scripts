# YouTube Music Kontrol Merkezi 7.0

**Betik:** `Youtube-Music-Control-paneli.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube Music'te ses, görünüm, tekrar ve oynatma davranışlarını tek bir yerde özelleştirmek için yerleşik kontroller sınırlıdır.

## Platformda tam olarak neyi değiştirir?

Yüzen kontrol paneli; tema/renk seçenekleri, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve yerel ses parçası önbelleği sunar.

## Nasıl çalışır?

Betik sayfa yüklenirken YouTube Music arayüzüne müdahale eder. Tercihleri `ytm-pro4-*` anahtarlarıyla localStorage'da saklar; ses parçalarının yerel önbelleği için IndexedDB kullanır. Dinamik arayüz öğelerini gözlemler.

## Nasıl kullanılır?

music.youtube.com'u açın, betiğin eklediği yüzen paneli kullanın. Tema, ekolayzır, tekrar, önbellek ve oynatma davranışı ayarlarını panelden değiştirin; ayarlar tarayıcıda saklanır.

## Kapsam ve sınırlamalar

IndexedDB ve Web Audio/MediaSource davranışları tarayıcıya ve YouTube Music'in oynatma altyapısına bağlıdır. Reklam atlama ve otomatik duraklatma müdahaleleri YouTube değişikliklerinden etkilenebilir; yerel önbellek disk alanı kullanır.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Youtube-Music-Control-paneli.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Youtube-Music-Control-paneli.js](./Youtube-Music-Control-paneli.js)
