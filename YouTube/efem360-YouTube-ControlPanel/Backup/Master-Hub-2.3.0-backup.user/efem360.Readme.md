# Master Hub 2.3.0 Yedek Sürümü

**Script:** `Master-Hub-2.3.0-backup.user.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Arşiv sürümü

## What problem does it solve?

Master Hub 2.3 serisindeki modül bütünleşmesini ve eski sürüm davranışlarını korumak gerekir.

## What exactly changes on the platform?

2.3.0 sürümünün arşiv kopyasıdır. Dosyada merkezi panelle birlikte abonelik vurgulama/filtreleme, canlı sohbet, hız kontrolü, Katıl'a özel içerik gizleme, kompakt görünüm, Music kontrolleri, otomatik özet ve diğer yardımcı modüllere ait ayrı userscript blokları bulunur.

## How does it work?

Dosya birden fazla userscript metadata bloğu ve modül kodu içerir; her blok kendi eşleşme/izin tanımlarına göre çalışır. Modül ayarları Tampermonkey depolamasını, bazı modüller Gist ve Return YouTube Dislike servislerini kullanır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.3.0-backup.user.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Arşiv kopyasıdır. Güncel Master Hub ile birlikte etkinleştirilmesi çakışma ve çift işlem oluşturabilir. Harici servisler, YouTube arayüzü ve her modülün kendi koşulları geçerlidir.

## Source

[Master-Hub-2.3.0-backup.user.js](./Master-Hub-2.3.0-backup.user.js)
