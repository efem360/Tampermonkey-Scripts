# YouTube Dil Seçimi

**Script:** `efem360-YouTube-Dil-Secimi.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube arayüz dilini değiştirmek için hesap veya çerez ayarları arasında gezinmek gerekebilir.

## What exactly changes on the platform?

YouTube URL'sindeki `hl` dil tercihini değiştirerek arayüz dilini seçmeye yönelik kısa bir akış sağlar.

## How does it work?

Betik YouTube sayfasında dil tercihi parametresini kullanır; sayfa adresindeki `hl` değerini değiştirerek YouTube'un kendi dil seçimini uygulatır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Dil-Secimi.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Bu betik yalnızca arayüz dilini etkiler; video sesini, altyazı dilini veya ülke/bölge ayarını değiştirmez. YouTube'un desteklediği dil kodları geçerlidir.

## Source

[efem360-YouTube-Dil-Secimi.js](./efem360-YouTube-Dil-Secimi.js)
