# YouTube Beğenmeme Sayacı

**Betik:** `efem360-YouTube-Begenmeme-Sayaci.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

YouTube standart arayüzünde beğenmeme sayısı gösterilmediğinden oy bilgisi eksik kalır.

## Platformda tam olarak neyi değiştirir?

Video ve Shorts sayfalarına beğenmeme göstergesi ekler; oy geçişlerini ve görünüm renklerini yönetir.

## Nasıl çalışır?

YouTube video kimliği ve beğeni düğmesi durumunu izler; sayı/gösterge öğesini oluşturur ve DOM değişikliklerinde günceller. Tercihler ve gerekli erişim bilgileri userscript depolamasında tutulur.

## Nasıl kullanılır?

YouTube video veya Shorts sayfasını açın. Betik uygun oynatıcı alanında göstergeleri otomatik ekler; görünüm seçenekleri varsa betiğin panelinden düzenlenir.

## Kapsam ve sınırlamalar

Gösterilen değer resmi YouTube sayısı değildir; kullanılan Return YouTube Dislike verisine ve servis erişimine bağlıdır. YouTube Music kapsam dışıdır.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Begenmeme-Sayaci.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Begenmeme-Sayaci.js)
