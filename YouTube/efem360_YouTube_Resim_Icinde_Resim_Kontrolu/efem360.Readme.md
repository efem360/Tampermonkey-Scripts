# YouTube Resim İçinde Resim Kontrolü

**Script:** `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Video öğesinin ayrı bir Resim İçinde Resim penceresine taşınması istenmeyebilir.

## What exactly changes on the platform?

YouTube video öğelerinin Picture-in-Picture moduna geçmesini engeller.

## How does it work?

Betik video öğelerine PiP davranışını engelleyen özellik/olay müdahalesi uygular; MutationObserver ile sonradan eklenen video öğelerini de işler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Yalnızca `www.youtube.com` kapsamındadır. Tarayıcı ve YouTube'un PiP API uygulaması değişirse engelleme davranışı etkilenebilir.

## Source

[efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js](./efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js)
