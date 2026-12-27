# YouTube Master Hub 2.2.0

**Script:** `Master-Hub.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube üzerindeki birden fazla yardımcı betiği ve arayüz davranışını ayrı ayrı yönetmek yerine tek noktadan kontrol etmek gerekir.

## What exactly changes on the platform?

YouTube için merkezi kontrol paneli ve birden fazla yerleşik modül sunar. Kaynakta modül etkinleştirme/değer saklama, beğeni otomasyonu, engelleme/filtreleme, Shorts ve yorum kontrolleri ile beğenmeme verisi gösterimi gibi işlevler bulunur.

## How does it work?

Panel modül durumlarını Tampermonkey depolamasında saklar; YouTube'un SPA gezinmesini ve dinamik DOM eklemelerini gözlemleyerek etkin modülleri yeni içeriklerde de uygular. Beğenmeme sayıları için Return YouTube Dislike servisine istek atar.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Bu dosya 2.2.0 sürümünün arşivlenmiş/bağımsız kopyasıdır. Bazı özellikler YouTube DOM'una ve harici Return YouTube Dislike servisine bağlıdır; YouTube değişiklikleri uyumluluğu etkileyebilir.

## Source

[Master-Hub.js](./Master-Hub.js)
