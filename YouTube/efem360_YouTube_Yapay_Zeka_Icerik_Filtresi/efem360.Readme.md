# YouTube Yapay Zeka İçerik Filtresi

**Script:** `efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Yapay zekâ ile oluşturuldu etiketi taşıyan videoları akışta ayırt etmek veya filtrelemek zor olabilir.

## What exactly changes on the platform?

Video ve Shorts kartlarını `Made with AI / Yapay zeka ile oluşturuldu` etiketine göre gizler, soluklaştırır veya yalnızca etiketli içerikleri gösterir.

## How does it work?

Betik kartların etiket ve açıklama alanlarını tarar; seçilen moda göre kartları gizler veya CSS ile görünümünü değiştirir. Mod ve tercihler userscript depolamasında saklanır; menü komutu ile mod seçimi yapılır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Filtre, YouTube'un etiketi sayfa DOM'unda sunmasına bağlıdır. Etiketlenmemiş yapay zekâ içerikleri tespit edilmez; yanlış etiketleme YouTube'un kendi verisinden kaynaklanabilir.

## Source

[efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js](./efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js)
