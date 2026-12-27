# YouTube Yorum Sütunu ve Temizlik Düzeni

**Betik:** `efem360-YouTube-Comment-Column-and-Layout-Cleanup.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Yorumların video ve öneri sütunundan ayrı konumlanması yorumları takip etmeyi zorlaştırır.

## Platformda tam olarak neyi değiştirir?

Yorumları video ile öneri sütunu arasına taşır; tanıtım, kart ipucu ve topluluk gönderisi öğelerini gizler.

## Nasıl çalışır?

YouTube izleme sayfasının DOM/CSS düzenini değiştirir; yorum konteynerini yeniden konumlandırır ve hedeflenen arayüz öğelerini gizler.

## Nasıl kullanılır?

Bir YouTube video sayfasını açın. Yorum sütunu düzeni ve temizlik otomatik uygulanır; panel veya kısayol yoktur.

## Kapsam ve sınırlamalar

Masaüstü izleme sayfası DOM'una bağlıdır. Mobil görünümde veya YouTube arayüzü değiştiğinde aynı düzen oluşmayabilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Comment-Column-and-Layout-Cleanup.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
