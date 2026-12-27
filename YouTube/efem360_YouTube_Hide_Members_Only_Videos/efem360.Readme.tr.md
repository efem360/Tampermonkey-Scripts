# YouTube Katıla Özel Videoları Gizle

**Betik:** `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Üyelik gerektiren Katıl'a özel videolar ana sayfa ve öneri kartlarında görünmeye devam edebilir.

## Platformda tam olarak neyi değiştirir?

Members only/Katıla özel rozeti taşıyan video kartlarını masaüstü ve mobil YouTube arayüzünde gizler.

## Nasıl çalışır?

Video kartlarındaki rozet metni ve aria-label değerlerini denetler; eşleşen kartı gizler ve DOM değişikliklerinde yeni kartları yeniden tarar.

## Nasıl kullanılır?

YouTube ana sayfasını veya önerileri açın. Tanınan Katıl'a özel kartlar otomatik gizlenir.

## Kapsam ve sınırlamalar

Algılama YouTube'un rozet metni/etiketine bağlıdır. Rozet bulunmayan veya farklı işaretlenen içerikler filtrelenmez.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Katila-Ozel-Videolari-Gizle.js)
