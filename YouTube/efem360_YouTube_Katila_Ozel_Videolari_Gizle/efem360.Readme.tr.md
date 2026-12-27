# YouTube Katıla Özel Videoları Gizle

**Betik:** `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Üyelik gerektiren Katıl'a özel videolar ana sayfa ve öneri kartlarında görünerek herkese açık içeriklerden ayrılmayı zorlaştırabilir.

## Platformda tam olarak neyi değiştirir?

YouTube masaüstü ve mobil arayüzünde Members only/Katıla özel rozeti taşıyan video kartlarını gizler.

## Nasıl çalışır?

Betik video kartlarındaki rozetin aria-label/metnini kontrol eder, eşleşen kartı gizler ve DOM değişikliklerini izleyerek yeni kartlara da uygular.

## Nasıl kullanılır?

YouTube ana sayfasını veya video önerilerini açın; Katıl'a özel rozeti tanınan kartlar otomatik gizlenir. Kullanıcı ayarı veya kısayol bulunmaz.

## Kapsam ve sınırlamalar

Rozet metninin/etiketinin YouTube tarafından nasıl sunulduğuna bağlıdır. Üyelik rozeti olmayan içerikler filtrelenmez; YouTube arayüz değişiklikleri algılamayı etkileyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Katila-Ozel-Videolari-Gizle.js](./efem360-YouTube-Katila-Ozel-Videolari-Gizle.js)
