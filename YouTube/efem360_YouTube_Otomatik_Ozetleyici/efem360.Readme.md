# YouTube Otomatik Özetleyici

**Script:** `efem360-YouTube-Otomatik-Ozetleyici.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Her video için YouTube'un Ask panelini elle açıp özet istemi yazmak tekrar eden bir işlemdir.

## What exactly changes on the platform?

Ask panelini otomatik açar, özet istemini gönderir ve klavye kısayollarıyla otomatik özet, panel, canlı sohbet ve oynatma listesi davranışını yönetir.

## How does it work?

YouTube'un yerel Ask panelini arayüz üzerinden kontrol eder; prompt ve durum tercihlerini localStorage'da saklar. Panelin odak durumunu yöneterek YouTube oynatıcı kısayollarının çalışmasını korumaya çalışır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Otomatik-Ozetleyici.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

YouTube Ask/Soru özelliği hesabınızda görünür olmalıdır. YouTube panelinin düğme/etiketleri değişirse otomasyon etkilenebilir; özetin içeriğini YouTube'un kendi yapay zekâ özelliği üretir.

## Source

[efem360-YouTube-Otomatik-Ozetleyici.js](./efem360-YouTube-Otomatik-Ozetleyici.js)
