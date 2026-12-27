# Master Hub 2.2.0 Bağımsız Kopya

**Script:** `efem360-Master-Hub.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube yardımcı modüllerini tek panelden yönetmek ve eski 2.2.0 davranışını ayrı bir dosyada korumak gerekir.

## What exactly changes on the platform?

YouTube Master Hub 2.2.0 sürümünün bağımsız kopyasıdır; merkezi modül paneli ve sürümde yer alan entegre YouTube özelliklerini içerir.

## How does it work?

Modül durumlarını Tampermonkey depolamasında saklar; sayfa geçişlerini ve dinamik YouTube öğelerini izler. Beğenmeme bilgisi için Return YouTube Dislike servisine bağlanır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-Master-Hub.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Eski 2.2.0 sürümüdür. `YouTube/efem360-YouTube-ControlPanel` altındaki daha yeni sürümlerle aynı anda çalıştırılması önerilmez; ortak arayüz ve depolama anahtarları çakışabilir.

## Source

[efem360-Master-Hub.js](./efem360-Master-Hub.js)
