# efem360 Google Control Panel

**Betik:** `efem360-Google-ControlPanel.js`  
**Platform:** Google / Gmail  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Google aramalarında gelişmiş sorguları, yardımcı araçları ve farklı dil/dönüşüm işlemlerini ayrı ayrı açmak zaman alır.

## Platformda tam olarak neyi değiştirir?

Google arama sayfasına arama odaklı merkezi bir kontrol paneli ekler. Kaynakta gelişmiş arama/OSINT operatörleri, panel dili, çeviri alanları, döviz dönüştürme ve uçuş bağlantısı hazırlama gibi araçlar bulunur.

## Nasıl çalışır?

Betik Google arama arayüzüne panel ve etkileşimli kontroller ekler; arama metnini oluşturma/kopyalama, dil alanlarını değiştirme ve bazı çevrimiçi servislerden veri alma işlevlerini yürütür. Panel tercihleri userscript depolamasına, destek yoksa yerel depolamaya yazılır.

## Nasıl kullanılır?

Google arama sayfasında eklenen kontrol panelini açıp ilgili aracı seçin. Arama sorgusu hazırlamak için arama alanlarını kullanın; arama, kopyalama, çeviri veya dönüşüm kontrollerini panel içinden çalıştırın.

## Kapsam ve sınırlamalar

Bazı araçlar Google Translate API'sine veya piyasa döviz verisi sağlayan harici alan adına istek gönderir. Ağ erişimi ve servis yanıtları gereklidir; sonuçların doğruluğu ilgili dış servise bağlıdır. Paneldeki özelliklerin kapsamı betiğin mevcut sürümüyle sınırlıdır.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-Google-ControlPanel.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-Google-ControlPanel.js](./efem360-Google-ControlPanel.js)
