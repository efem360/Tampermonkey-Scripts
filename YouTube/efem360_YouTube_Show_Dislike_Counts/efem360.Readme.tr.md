# YouTube Beğenmeme Sayılarını Göster

**Betik:** `efem360-YouTube-Begenmeme-Sayilarini-Goster.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

YouTube standart arayüzünde beğenmeme sayısı bulunmadığından video oy dağılımı tam görünmez.

## Platformda tam olarak neyi değiştirir?

YouTube video ve Shorts sayfalarında Return YouTube Dislike tahmini beğenmeme sayısını gösterir.

## Nasıl çalışır?

Video kimliğini ve oynatıcıdaki beğeni alanını bulur; ilgili tahmini veriyi alıp sayfaya ekler. MutationObserver yeni sayfalarda göstergenin kurulmasını sağlar.

## Nasıl kullanılır?

YouTube video sayfasını açın. Uygun beğeni alanında tahmini beğenmeme sayısı otomatik görünür; ayrıca panel veya kısayol yoktur.

## Kapsam ve sınırlamalar

Resmi YouTube verisi değildir; Return YouTube Dislike tahminidir. Servis erişimi ve YouTube DOM değişiklikleri sonucu etkiler.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Begenmeme-Sayilarini-Goster.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js)
