# Master Hub 2.3.1 Yedek Sürümü

**Script:** `Master-Hub-2.3.1-backup.user.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Arşiv sürümü

## What problem does it solve?

2.3.1 sürümündeki bütünleşik modül paketini koruyup önceki sürümle karşılaştırmak gerekir.

## What exactly changes on the platform?

Master Hub 2.3.1 arşividir. Merkezi panel ve dosyada ayrı metadata bloklarıyla tanımlanan YouTube yardımcı modüllerini bir arada tutar.

## How does it work?

Dosya çoklu userscript bloklarından oluşur. Her blok kendi `@match` ve izinleriyle ilgili YouTube yüzeyinde çalışır; ortak panel tercihleri userscript depolamasına yazılır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.3.1-backup.user.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Yedek sürümdür; güncel sürüm değildir. YouTube'un değişen DOM/API yapısı ve harici servisler nedeniyle bazı modüller artık beklenen sonucu vermeyebilir.

## Source

[Master-Hub-2.3.1-backup.user.js](./Master-Hub-2.3.1-backup.user.js)
