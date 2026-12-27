# YouTube Otomatik Özetleyici

**Betik:** `efem360-YouTube-Otomatik-Ozetleyici.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Her video için YouTube'un Ask panelini elle açıp özet istemi yazmak tekrar eden bir işlemdir.

## Platformda tam olarak neyi değiştirir?

Ask panelini otomatik açar, özet istemini gönderir ve klavye kısayollarıyla otomatik özet, panel, canlı sohbet ve oynatma listesi davranışını yönetir.

## Nasıl çalışır?

YouTube'un yerel Ask panelini arayüz üzerinden kontrol eder; prompt ve durum tercihlerini localStorage'da saklar. Panelin odak durumunu yöneterek YouTube oynatıcı kısayollarının çalışmasını korumaya çalışır.

## Nasıl kullanılır?

Kısayollar: Alt+S otomatik özeti aç/kapat; Alt+R hemen çalıştır; Alt+X Ask panelini kapat; Alt+C canlı sohbeti aç/kapat; Alt+Shift+C bu video için sohbeti gizle/göster; Alt+P özel istem; Alt+O oynatma listesi modu; Alt+H tanılama; Alt+Q ilk kuyruk öğesini kaldır.

## Kapsam ve sınırlamalar

YouTube Ask/Soru özelliği hesabınızda görünür olmalıdır. YouTube panelinin düğme/etiketleri değişirse otomasyon etkilenebilir; özetin içeriğini YouTube'un kendi yapay zekâ özelliği üretir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Otomatik-Ozetleyici.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Otomatik-Ozetleyici.js](./efem360-YouTube-Otomatik-Ozetleyici.js)
