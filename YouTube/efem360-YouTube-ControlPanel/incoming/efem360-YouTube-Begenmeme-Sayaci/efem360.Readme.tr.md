# YouTube Beğenmeme Sayacı

**Betik:** `efem360-YouTube-Begenmeme-Sayaci.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube beğenmeme sayısını standart arayüzde göstermediği için kullanıcıların tahmini sayıya erişmesi zordur.

## Platformda tam olarak neyi değiştirir?

Video ve Shorts arayüzüne beğenmeme sayısı/oy durumu göstergesi ekler; beğeni ve beğenmeme geçişlerini izleyip görünümü günceller.

## Nasıl çalışır?

YouTube'un beğeni düğmesi ve video kimliği gibi arayüz verilerini izler; oy durumunu ve sayı bilgisini hesaplayıp ek düğme/gösterge oluşturur. Tercih ve erişim bilgilerini userscript depolamasında saklar.

## Nasıl kullanılır?

YouTube video veya Shorts sayfasını açın. Betik uygun oynatıcı alanına beğenmeme göstergesini ekler; ayrıca manuel kurulum dışında bir işlem gerekmez.

## Kapsam ve sınırlamalar

Sayıların kaynağı ve doğruluğu kullanılan Return YouTube Dislike verisine/erişimine bağlıdır; resmi YouTube sayısı değildir. API erişimi veya DOM değişikliği göstergenin görünmesini engelleyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Begenmeme-Sayaci.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Begenmeme-Sayaci.js](./efem360-YouTube-Begenmeme-Sayaci.js)
