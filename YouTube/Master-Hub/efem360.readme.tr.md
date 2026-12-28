# YouTube Master Hub 2.2.0

**Betik:** `Master-Hub.js`  
**Platform:** YouTube, YouTube Music and Studio

## Hangi sorunu çözer?

YouTube yardımcı işlevlerini tek noktadan yönetmek yerine ayrı ayrı kurup ayarlamak gerekir.

## Platformda tam olarak neyi değiştirir?

YouTube için merkezi modül paneli ve birden fazla yerleşik yardımcı özellik sunar; modül durumları Tampermonkey depolamasında saklanır.

## Nasıl çalışır?

Panel modülleri etkinleştirip devre dışı bırakır. Betik YouTube'un SPA gezinmesini ve dinamik DOM öğelerini izler; beğenmeme verisi için Return YouTube Dislike servisine bağlanır.

## Nasıl kullanılır?

Tampermonkey'e kurup YouTube'u yenileyin. Paneli açın, istediğiniz modülü etkinleştirin ve varsa modül ayarlarını panelden düzenleyin.

## Kapsam ve sınırlamalar

2.2.0 sürümüdür. YouTube DOM değişiklikleri ve Return YouTube Dislike servisi bazı özellikleri etkileyebilir; daha yeni Master Hub sürümüyle birlikte çalıştırmayın.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Master-Hub.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Master-Hub.js)
