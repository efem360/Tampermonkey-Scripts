# YouTube Ülke Seçimi

**Script:** `efem360-YouTube-Ulke-Secimi.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube'un bölgesel içerik ve trend tercihlerini değiştirmek için ülke ayarını bulmak gerekebilir.

## What exactly changes on the platform?

YouTube URL'sindeki `gl` bölge tercihini değiştirerek ülke/bölge seçimini uygular.

## How does it work?

Betik YouTube sayfasında `gl` parametresini kullanır; seçilen bölge kodunu URL'ye ekleyerek YouTube'un bölgesel içerik tercihine aktarır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Ulke-Secimi.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Bu ayar arayüz dili değildir; dil için `hl` parametresi kullanılır. Bölgesel içerik ve trendler YouTube'un ülke kodlarına ve hesabın diğer tercihleriyle birlikte belirlenir.

## Source

[efem360-YouTube-Ulke-Secimi.js](./efem360-YouTube-Ulke-Secimi.js)
