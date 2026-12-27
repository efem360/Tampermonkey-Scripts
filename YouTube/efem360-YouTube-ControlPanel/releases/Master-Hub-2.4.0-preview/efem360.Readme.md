# Master Hub 2.4.0 Önizleme Sürümü

**Script:** `Master-Hub-2.4.0-preview.user.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube ve YouTube Music yardımcı işlevlerini daha az yer kaplayan, aranabilir bir merkezden yönetmek gerekir.

## What exactly changes on the platform?

2.4.0 önizlemesi; minimal ve aranabilir merkezi panel yaklaşımını kullanır. Kaynakta modül durumları ve birden fazla yerleşik YouTube özelliği bulunur.

## How does it work?

Panel modülleri Tampermonkey depolamasında saklar; YouTube, mobil YouTube, YouTube Music ve Studio sayfalarında çalışacak şekilde eşleşir. DOM gözlemcileri SPA geçişlerinde arayüzü günceller.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.4.0-preview.user.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Önizleme sürümüdür. Ana Master Hub ile aynı anda etkinleştirmeyin; aynı modüller ve depolama anahtarları çakışabilir. Özelliklerin kararlılığı nihai sürüm garantisi taşımaz.

## Source

[Master-Hub-2.4.0-preview.user.js](./Master-Hub-2.4.0-preview.user.js)
