# YouTube Music Kontrol Merkezi 7.0

**Script:** `Youtube-Music-Control-paneli.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube Music'te ses, görünüm, tekrar ve oynatma davranışlarını tek bir yerde özelleştirmek için yerleşik kontroller sınırlıdır.

## What exactly changes on the platform?

Yüzen kontrol paneli; tema/renk seçenekleri, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve yerel ses parçası önbelleği sunar.

## How does it work?

Betik sayfa yüklenirken YouTube Music arayüzüne müdahale eder. Tercihleri `ytm-pro4-*` anahtarlarıyla localStorage'da saklar; ses parçalarının yerel önbelleği için IndexedDB kullanır. Dinamik arayüz öğelerini gözlemler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Youtube-Music-Control-paneli.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

IndexedDB ve Web Audio/MediaSource davranışları tarayıcıya ve YouTube Music'in oynatma altyapısına bağlıdır. Reklam atlama ve otomatik duraklatma müdahaleleri YouTube değişikliklerinden etkilenebilir; yerel önbellek disk alanı kullanır.

## Source

[Youtube-Music-Control-paneli.js](./Youtube-Music-Control-paneli.js)
