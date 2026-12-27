# YouTube Beğenmeme Sayılarını Göster

**Script:** `efem360-YouTube-Begenmeme-Sayilarini-Goster.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube standart arayüzünde beğenmeme sayısı yer almadığı için video oy dağılımı görünmez.

## What exactly changes on the platform?

YouTube video ve mobil izleme sayfalarında Return YouTube Dislike tahmini beğenmeme sayısını gösterir.

## How does it work?

Betik video kimliğini ve oynatıcıdaki beğeni alanını tespit eder; ilgili beğenmeme verisini alıp sayfaya gösterir. MutationObserver yeni video sayfalarına geçişte göstergenin yeniden kurulmasını sağlar.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Begenmeme-Sayilarini-Goster.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Resmi YouTube verisi değildir; Return YouTube Dislike hizmetinin tahminidir. Servis erişimi, video verisinin bulunması ve YouTube DOM'u sonucu etkiler. YouTube Music kapsam dışıdır.

## Source

[efem360-YouTube-Begenmeme-Sayilarini-Goster.js](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js)
