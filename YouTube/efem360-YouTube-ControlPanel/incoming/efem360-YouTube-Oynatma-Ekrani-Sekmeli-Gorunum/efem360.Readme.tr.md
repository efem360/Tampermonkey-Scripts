# YouTube Sekmeli Görünüm (Bağımsız)

**Betik:** `efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Açıklama, yorum ve önerileri aynı anda göstermek video alanını daraltır ve sayfa içinde kaydırmayı artırır.

## Platformda tam olarak neyi değiştirir?

Açıklama, yorumlar ve önerilen videoları sağ panelde sekmeler halinde sunar; aktif sekmeyi hatırlar.

## Nasıl çalışır?

YouTube sayfa bileşenlerini sekmeli panelde düzenler. Seçilen sekme userscript depolamasında, API yoksa localStorage'da saklanır.

## Nasıl kullanılır?

Video sayfasında sağ paneldeki Açıklama, Yorumlar veya Öneriler sekmesine tıklayın. Son seçilen sekme sonraki açılışta korunur.

## Kapsam ve sınırlamalar

Bağımsız sürümdür ve dış kaynak gerektirmez. YouTube sayfa/oynatıcı DOM'u değişirse panel yerleşimi etkilenebilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js)
