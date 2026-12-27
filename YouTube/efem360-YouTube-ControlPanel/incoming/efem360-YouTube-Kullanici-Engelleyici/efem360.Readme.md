# YouTube Kullanıcı Engelleyici

**Script:** `efem360-YouTube-Kullanici-Engelleyici.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Belirli kanalların içeriklerini ana sayfa, arama ve yorumlarda tekrar tekrar görmek istemeyen kullanıcılar için merkezi engelleme gerekir.

## What exactly changes on the platform?

Kara liste ve beyaz liste mantığıyla kanal içeriklerini filtreler; eşleşen video ve yorumları gizler, Shorts için ayrı gizleme seçeneği sunar.

## How does it work?

Kanal/yorum yazarı bilgilerini listelerle karşılaştırır; eşleşen kartları ve yorumları DOM'dan gizler. Liste ve seçenekler userscript depolamasında tutulur; YouTube SPA geçişlerinde tarama yenilenir.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Kullanici-Engelleyici.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Embed ve canlı sohbet sayfaları kapsam dışıdır. Kanal kimliğinin sayfada bulunması gerekir; YouTube'un yorum ve kart yapısı değişirse bazı öğeler kaçabilir.

## Source

[efem360-YouTube-Kullanici-Engelleyici.js](./efem360-YouTube-Kullanici-Engelleyici.js)
