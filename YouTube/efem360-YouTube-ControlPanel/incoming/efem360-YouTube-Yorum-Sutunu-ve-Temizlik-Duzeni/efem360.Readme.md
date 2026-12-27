# YouTube Yorum Sütunu ve Temizlik Düzeni

**Script:** `efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Yorumların video ve öneri sütunundan ayrı konumlanması, video izlerken yorumları takip etmeyi zorlaştırabilir; bazı tanıtım ve ipucu öğeleri de alanı doldurur.

## What exactly changes on the platform?

Yorum bölümünü video ile öneri sütunu arasına taşır; tanıtımları, kart ipuçlarını ve topluluk gönderilerini gizler, öneri alanında temizlik uygular.

## How does it work?

Betik YouTube izleme sayfasının CSS/DOM düzenini değiştirir; yorum konteynerini yeniden konumlandırır ve hedeflenen tanıtım/ipuçları/topluluk öğelerini gizler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Yerleşim YouTube'un masaüstü izleme sayfası DOM'una bağlıdır. Mobil görünümde veya YouTube arayüzü değiştiğinde aynı düzen oluşmayabilir.

## Source

[efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js](./efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js)
