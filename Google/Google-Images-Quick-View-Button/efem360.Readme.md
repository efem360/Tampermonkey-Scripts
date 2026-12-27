# Google Görseller Hızlı Görüntüleyici

**Script:** `Google-Images-Quick-View-Button.js`  
**Platform:** Google / Gmail  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Google Görseller sonuçlarında orijinal görseli açmak için her sonuçta ayrı menüler arasında gezinmek gerekir.

## What exactly changes on the platform?

Görsel sonuçlarına hızlı görüntüleme düğmeleri ekler; seçilen görselin doğrudan/orijinal adresini tek işlemle açmayı hedefler.

## How does it work?

Google Görseller sonuç kartlarını tarar, uygun görsel bağlantısı için düğme oluşturur ve sayfa dinamik olarak güncellendiğinde yeni sonuçları da işler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Google-Images-Quick-View-Button.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Google arama alan adlarında çalışır. Google'ın sonuç kartı HTML'si değişirse düğmelerin yerleşimi veya hedef görsel adresinin bulunması etkilenebilir.

## Source

[Google-Images-Quick-View-Button.js](./Google-Images-Quick-View-Button.js)
