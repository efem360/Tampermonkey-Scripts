# YouTube Sekmeli Görünüm

**Script:** `efem360-YouTube-Sekmeli-Gorunum.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Açıklama, yorum ve önerileri aynı anda sayfada göstermek video alanını daraltır.

## What exactly changes on the platform?

YouTube video sayfasında açıklama, yorumlar ve önerileri sağ panelde sekmeler halinde sunar; seçilen sekmeyi saklar.

## How does it work?

Mevcut YouTube sayfa bileşenlerini sekmeli bir panel içinde düzenler; aktif sekme değerini userscript depolamasında, yoksa localStorage'da saklar. MutationObserver sayfa geçişlerini takip eder.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Sekmeli-Gorunum.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Bağımsız sürümdür. YouTube'un sayfa bileşenleri ve embed düzeni değişirse panelin yerleşimi/sekme içeriği etkilenebilir.

## Source

[efem360-YouTube-Sekmeli-Gorunum.js](./efem360-YouTube-Sekmeli-Gorunum.js)
