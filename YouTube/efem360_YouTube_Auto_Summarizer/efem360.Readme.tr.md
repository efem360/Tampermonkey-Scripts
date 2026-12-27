# YouTube Otomatik Özetleyici

**Betik:** `efem360-YouTube-Otomatik-Ozetleyici.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Her videoda Ask panelini elle açıp özet istemi yazmak tekrarlanan bir işlemdir.

## Platformda tam olarak neyi değiştirir?

Ask panelini otomatik açar ve özet istemini gönderir; kısayollarla otomatik özet, sohbet, panel ve oynatma listesi davranışını yönetir.

## Nasıl çalışır?

YouTube'un yerel Ask panelini arayüz üzerinden kontrol eder; istem ve durum tercihlerini localStorage'da saklar. Panel odağını yöneterek oynatıcı kısayollarını korumaya çalışır.

## Nasıl kullanılır?

Alt+S otomatik özet; Alt+R şimdi çalıştır; Alt+X paneli kapat; Alt+C canlı sohbeti değiştir; Alt+Shift+C bu video için sohbeti gizle/göster; Alt+P özel istem; Alt+O oynatma listesi modu; Alt+H tanılama; Alt+Q ilk kuyruk öğesini kaldırır.

## Kapsam ve sınırlamalar

Ask özelliği hesabınızda kullanılabilir olmalıdır. YouTube panelinin DOM/etiketleri değişirse otomasyon etkilenir; özeti YouTube'un kendi yapay zekâ özelliği üretir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Otomatik-Ozetleyici.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Otomatik-Ozetleyici.js)
