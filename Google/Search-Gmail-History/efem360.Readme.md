# Gmail Geçmiş Görüşmeleri Ara

**Script:** `Search-Gmail-History.js`  
**Platform:** Google / Gmail  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Bir kişiyle daha önce yapılan yazışmaları bulmak için Gmail'de adresi kopyalayıp arama alanına elle yazmak gerekir.

## What exactly changes on the platform?

Gmail kişi/e-posta arayüzünde e-posta adresinin yanına geçmiş yazışmaları aramaya yönelik bir mektup simgesi ekler.

## How does it work?

Gmail ve Google Contacts sayfalarındaki kişi/e-posta öğelerini izler. Simgeye tıklandığında ilgili adresi Gmail aramasına taşıyan arama akışını başlatır; dinamik sayfa değişikliklerini MutationObserver ile takip eder.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Search-Gmail-History.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Gmail/Contacts arayüzünün tanınan kişi öğelerine bağlıdır. Google sayfa yapısı değişirse simge görünmeyebilir. Gmail arama sonuçlarının kapsamını Google belirler.

## Source

[Search-Gmail-History.js](./Search-Gmail-History.js)
