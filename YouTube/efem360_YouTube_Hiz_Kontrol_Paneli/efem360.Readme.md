# YouTube Hız Kontrol Paneli

**Script:** `efem360-YouTube-Hiz-Kontrol-Paneli.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube oynatma hızı menüsü sınırlı adımlarla seçim yapmayı gerektirebilir.

## What exactly changes on the platform?

Oynatıcı kontrol çubuğuna 0.5x adımlarla 5.0x'e kadar hız seçme düğmeleri ekler.

## How does it work?

Betik oynatıcı kontrol alanını bulur, hız seçenekleri için düğmeler ekler ve tıklanan değeri HTML video öğesinin playbackRate özelliğine uygular. MutationObserver oynatıcı yeniden oluşturulduğunda düğmeleri ekler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Hiz-Kontrol-Paneli.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

YouTube oynatıcı kontrol çubuğunun DOM yapısına bağlıdır. Tarayıcı veya video öğesi hız sınırları geçerlidir; ses tonu ve senkronizasyon çok yüksek hızlarda değişebilir.

## Source

[efem360-YouTube-Hiz-Kontrol-Paneli.js](./efem360-YouTube-Hiz-Kontrol-Paneli.js)
