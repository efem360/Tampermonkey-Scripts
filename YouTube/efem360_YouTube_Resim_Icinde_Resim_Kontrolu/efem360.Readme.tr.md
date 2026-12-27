# YouTube Resim İçinde Resim Kontrolü

**Betik:** `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Video öğesinin ayrı bir Resim İçinde Resim penceresine taşınması istenmeyebilir.

## Platformda tam olarak neyi değiştirir?

YouTube video öğelerinin Picture-in-Picture moduna geçmesini engeller.

## Nasıl çalışır?

Betik video öğelerine PiP davranışını engelleyen özellik/olay müdahalesi uygular; MutationObserver ile sonradan eklenen video öğelerini de işler.

## Nasıl kullanılır?

YouTube video sayfasını açın; video için PiP'e geçiş engellenir. Panel veya kısayol bulunmaz.

## Kapsam ve sınırlamalar

Yalnızca `www.youtube.com` kapsamındadır. Tarayıcı ve YouTube'un PiP API uygulaması değişirse engelleme davranışı etkilenebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js](./efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js)
