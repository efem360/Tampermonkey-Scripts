# efem360 Google Control Panel

**Script:** `efem360-Google-ControlPanel.js`  
**Platform:** Google / Gmail  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Google aramalarında gelişmiş sorguları, yardımcı araçları ve farklı dil/dönüşüm işlemlerini ayrı ayrı açmak zaman alır.

## What exactly changes on the platform?

Google arama sayfasına arama odaklı merkezi bir kontrol paneli ekler. Kaynakta gelişmiş arama/OSINT operatörleri, panel dili, çeviri alanları, döviz dönüştürme ve uçuş bağlantısı hazırlama gibi araçlar bulunur.

## How does it work?

Betik Google arama arayüzüne panel ve etkileşimli kontroller ekler; arama metnini oluşturma/kopyalama, dil alanlarını değiştirme ve bazı çevrimiçi servislerden veri alma işlevlerini yürütür. Panel tercihleri userscript depolamasına, destek yoksa yerel depolamaya yazılır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-Google-ControlPanel.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Bazı araçlar Google Translate API'sine veya piyasa döviz verisi sağlayan harici alan adına istek gönderir. Ağ erişimi ve servis yanıtları gereklidir; sonuçların doğruluğu ilgili dış servise bağlıdır. Paneldeki özelliklerin kapsamı betiğin mevcut sürümüyle sınırlıdır.

## Source

[efem360-Google-ControlPanel.js](./efem360-Google-ControlPanel.js)
