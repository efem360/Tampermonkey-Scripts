# Master Hub 2.3.3 Ana Userscript

**Script:** `Master-Hub.user.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube özelliklerini farklı betikler arasında dağınık tutmak yerine tek bir yönetim panelinde toplamak gerekir.

## What exactly changes on the platform?

2.3.3 sürümündeki merkezi kontrol panelini ve entegre modül paketini sunar. Kaynakta 18 modüllü panel yaklaşımı ile abone kanal vurgulama, abonelik filtresi, sohbet, hız, Katıl'a özel içerik, kompakt görünüm, Music ve otomatik özet gibi modül blokları yer alır.

## How does it work?

Panel, modül durumlarını Tampermonkey depolamasında saklar; her modül kendi eşleşme/izin tanımına göre YouTube yüzeyinde çalışır. YouTube SPA geçişleri MutationObserver ile izlenir.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub.user.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

2.3.3 sürümüdür; 2.4.0 önizlemesiyle aynı değildir. Dosya birden fazla userscript bloğu içerdiğinden çoklu blokları destekleyen userscript yöneticisi gerekir.

## Source

[Master-Hub.user.js](./Master-Hub.user.js)
