# efem360 Google Control Panel

**Betik:** `efem360-Google-ControlPanel.js`  
**Platform:** Google / Gmail

## Hangi sorunu çözer?

Google aramalarında gelişmiş sorgu operatörleri ve yardımcı araçları ayrı ayrı kullanmak zaman alır.

## Platformda tam olarak neyi değiştirir?

Google arama sayfasına gelişmiş arama/OSINT operatörleri, panel dili, çeviri, döviz dönüştürme ve uçuş bağlantısı hazırlama araçları içeren merkezi panel ekler.

## Nasıl çalışır?

Panel, sorgu oluşturma/kopyalama ve yardımcı araç kontrollerini sayfaya yerleştirir. Tercihleri userscript depolamasında, desteklenmediğinde localStorage'da tutar; çeviri ve döviz için harici servislere istek gönderebilir.

## Nasıl kullanılır?

Google arama sayfasında paneli açın, ihtiyacınız olan aracı seçin ve alanları doldurun. Arama, kopyalama, çeviri ve dönüştürme işlemlerini paneldeki ilgili kontrollerden başlatın.

## Kapsam ve sınırlamalar

Bazı araçlar Google Translate ve PiyasaDöviz servislerine ağ erişimi gerektirir. Harici servislerin yanıtı, erişilebilirliği ve veri güncelliği sonuçları etkiler.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-Google-ControlPanel.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-Google-ControlPanel.js)
