# YouTube Yorum Sütunu ve Temizlik Düzeni

**Betik:** `efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Yorumların video ve öneri sütunundan ayrı konumlanması, video izlerken yorumları takip etmeyi zorlaştırabilir; bazı tanıtım ve ipucu öğeleri de alanı doldurur.

## Platformda tam olarak neyi değiştirir?

Yorum bölümünü video ile öneri sütunu arasına taşır; tanıtımları, kart ipuçlarını ve topluluk gönderilerini gizler, öneri alanında temizlik uygular.

## Nasıl çalışır?

Betik YouTube izleme sayfasının CSS/DOM düzenini değiştirir; yorum konteynerini yeniden konumlandırır ve hedeflenen tanıtım/ipuçları/topluluk öğelerini gizler.

## Nasıl kullanılır?

YouTube video sayfasını açın; yorum sütunu ve arayüz temizliği otomatik uygulanır. Ayar paneli veya kısayol bulunmaz.

## Kapsam ve sınırlamalar

Yerleşim YouTube'un masaüstü izleme sayfası DOM'una bağlıdır. Mobil görünümde veya YouTube arayüzü değiştiğinde aynı düzen oluşmayabilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js](./efem360-YouTube-Yorum-Sutunu-ve-Temizlik-Duzeni.js)
