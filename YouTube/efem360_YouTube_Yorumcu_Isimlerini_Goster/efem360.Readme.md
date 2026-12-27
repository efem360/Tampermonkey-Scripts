# YouTube Yorumcu İsimlerini Göster

**Script:** `efem360-YouTube-Yorumcu-Isimlerini-Goster.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Yorumlarda ve canlı sohbetlerde kanal adı yerine `@handle` görünmesi, yorum sahibini tanımayı zorlaştırabilir.

## What exactly changes on the platform?

YouTube, YouTube Music, YouTube Studio ve canlı sohbetlerde uygun alanlarda kullanıcı adı yerine kanal adını gösterir.

## How does it work?

Betik yorum/sohbet öğelerindeki kullanıcı etiketi ve kanal adı verilerini eşleştirir; dinamik yorumlar eklendikçe MutationObserver ile metinleri günceller.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Yorumcu-Isimlerini-Goster.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Yalnızca sayfada kanal adı verisi mevcutsa dönüştürebilir. Embed ve bazı kimlik doğrulama sayfaları kapsam dışıdır; YouTube DOM değişiklikleri eşleşmeyi etkiler.

## Source

[efem360-YouTube-Yorumcu-Isimlerini-Goster.js](./efem360-YouTube-Yorumcu-Isimlerini-Goster.js)
