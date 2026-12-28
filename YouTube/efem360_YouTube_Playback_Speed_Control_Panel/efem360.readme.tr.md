# YouTube Hız Kontrol Paneli

**Betik:** `efem360-YouTube-Playback-Speed-Control-Panel.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

YouTube'un yerleşik hız menüsünde istenen değere ulaşmak için birden fazla seçim yapmak gerekebilir.

## Platformda tam olarak neyi değiştirir?

Oynatıcı kontrol çubuğuna 0.5x adımlarla 5.0x'e kadar hız düğmeleri ekler.

## Nasıl çalışır?

Oynatıcı kontrol alanına düğmeler ekler ve seçilen değeri video öğesinin `playbackRate` özelliğine uygular. MutationObserver oynatıcı yeniden oluşturulunca düğmeleri tekrar ekler.

## Nasıl kullanılır?

Video açın ve oynatıcı çubuğundaki hız düğmelerinden istediğiniz değeri seçin.

## Kapsam ve sınırlamalar

YouTube oynatıcı DOM yapısına bağlıdır. Çok yüksek hızlarda ses ve görüntü davranışı tarayıcının video öğesi sınırlarına bağlıdır.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Playback-Speed-Control-Panel.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Playback-Speed-Control-Panel.js)
