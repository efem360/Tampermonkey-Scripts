# YouTube Beğenmeme Sayılarını Göster

**Betik:** `efem360-YouTube-Begenmeme-Sayilarini-Goster.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube standart arayüzünde beğenmeme sayısı yer almadığı için video oy dağılımı görünmez.

## Platformda tam olarak neyi değiştirir?

YouTube video ve mobil izleme sayfalarında Return YouTube Dislike tahmini beğenmeme sayısını gösterir.

## Nasıl çalışır?

Betik video kimliğini ve oynatıcıdaki beğeni alanını tespit eder; ilgili beğenmeme verisini alıp sayfaya gösterir. MutationObserver yeni video sayfalarına geçişte göstergenin yeniden kurulmasını sağlar.

## Nasıl kullanılır?

YouTube video sayfasını açın; uygun beğeni alanında tahmini beğenmeme sayısı otomatik görüntülenir. Ayrı panel veya kısayol yoktur.

## Kapsam ve sınırlamalar

Resmi YouTube verisi değildir; Return YouTube Dislike hizmetinin tahminidir. Servis erişimi, video verisinin bulunması ve YouTube DOM'u sonucu etkiler. YouTube Music kapsam dışıdır.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Begenmeme-Sayilarini-Goster.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Begenmeme-Sayilarini-Goster.js](./efem360-YouTube-Begenmeme-Sayilarini-Goster.js)
