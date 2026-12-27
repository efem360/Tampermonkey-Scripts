# YouTube Yapay Zeka İçerik Filtresi

**Betik:** `efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Yapay zekâ ile oluşturuldu etiketi taşıyan videoları akışta ayırt etmek veya filtrelemek zor olabilir.

## Platformda tam olarak neyi değiştirir?

Video ve Shorts kartlarını `Made with AI / Yapay zeka ile oluşturuldu` etiketine göre gizler, soluklaştırır veya yalnızca etiketli içerikleri gösterir.

## Nasıl çalışır?

Betik kartların etiket ve açıklama alanlarını tarar; seçilen moda göre kartları gizler veya CSS ile görünümünü değiştirir. Mod ve tercihler userscript depolamasında saklanır; menü komutu ile mod seçimi yapılır.

## Nasıl kullanılır?

Tampermonkey menüsünden filtre modunu seçin. Gizle modunda etiketli içerikler kaldırılır; soluklaştırma modunda görünür ama belirginliği azalır; yalnızca göster modunda etiketli içerikler bırakılır.

## Kapsam ve sınırlamalar

Filtre, YouTube'un etiketi sayfa DOM'unda sunmasına bağlıdır. Etiketlenmemiş yapay zekâ içerikleri tespit edilmez; yanlış etiketleme YouTube'un kendi verisinden kaynaklanabilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js](./efem360-YouTube-Yapay-Zeka-Icerik-Filtresi.js)
