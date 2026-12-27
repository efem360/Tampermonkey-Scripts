# YouTube Music Kontrol Merkezi

**Script:** `efem360-YouTube-Music-Kontrol-Merkezi.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube Music'te tema, ses ve tekrar gibi davranışlar için tek bir özelleştirme noktası yoktur.

## What exactly changes on the platform?

Yüzen panel üzerinden tema, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve Opus/IndexedDB ses önbelleğini yönetir.

## How does it work?

Tercihler localStorage'da saklanır; ses önbelleği IndexedDB kullanır. Betik YouTube Music oynatıcı ve sayfa öğelerini izleyerek kontrolleri ekler ve ses akışına müdahale eder.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Music-Kontrol-Merkezi.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Ses önbelleği yerel disk alanı kullanır. YouTube Music'in akış/oynatıcı altyapısındaki değişiklikler EQ, Opus önbelleği, reklam atlama ve duraklatma müdahalelerini etkileyebilir.

## Source

[efem360-YouTube-Music-Kontrol-Merkezi.js](./efem360-YouTube-Music-Kontrol-Merkezi.js)
