# YouTube Resim İçinde Resim Kontrolü

**Betik:** `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Video öğesinin ayrı bir Picture-in-Picture penceresine taşınması istenmeyebilir.

## Platformda tam olarak neyi değiştirir?

YouTube video öğelerinin Resim İçinde Resim moduna geçmesini engeller.

## Nasıl çalışır?

Video öğelerine PiP davranışını engelleyen özellik/olay müdahalesi uygular; MutationObserver sonradan eklenen videoları da işler.

## Nasıl kullanılır?

YouTube video sayfasını açın. Video için PiP'e geçiş engellenir; panel veya kısayol gerekmez.

## Kapsam ve sınırlamalar

Yalnızca www.youtube.com kapsamındadır. Tarayıcının PiP API davranışı ve YouTube değişiklikleri sonucu etkileyebilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js)
