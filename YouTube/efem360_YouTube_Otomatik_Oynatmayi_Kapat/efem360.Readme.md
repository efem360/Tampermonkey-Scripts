# YouTube Otomatik Oynatmayı Kapat

**Script:** `efem360-YouTube-Otomatik-Oynatmayi-Kapat.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Oynatma listesi, kanal tanıtımı, ana sayfa önizlemesi ve Shorts içerikleri kullanıcı istemeden otomatik başlayabilir.

## What exactly changes on the platform?

Oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts için otomatik oynatma davranışını devre dışı bırakır.

## How does it work?

Betik YouTube video/önizleme öğelerini ve otomatik oynatma kontrollerini izler; uygun öğelerde otomatik oynatma davranışını durdurur. MutationObserver yeni eklenen içerikleri takip eder.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Otomatik-Oynatmayi-Kapat.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

YouTube'un otomatik oynatma mekanizması farklı sayfa türlerinde değişebilir. Betik yalnızca kaynakta ele alınan otomatik oynatma senaryolarını kapsar.

## Source

[efem360-YouTube-Otomatik-Oynatmayi-Kapat.js](./efem360-YouTube-Otomatik-Oynatmayi-Kapat.js)
