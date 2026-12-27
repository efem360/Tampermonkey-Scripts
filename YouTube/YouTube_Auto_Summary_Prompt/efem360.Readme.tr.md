# YouTube Otomatik Özetleyici

**Betik:** `Youtube-Otomatik-Soru-Sordur.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Her videoda YouTube'un Ask panelini elle açıp özet istemi göndermek tekrarlanan bir işlemdir.

## Platformda tam olarak neyi değiştirir?

YouTube Ask/Soru panelini otomatik açar, özet istemini gönderir ve kısayollarla otomatik özet, panel, canlı sohbet ve oynatma listesi davranışını yönetir.

## Nasıl çalışır?

YouTube'un yerel Ask panelindeki düğme ve giriş alanlarını bulur; istemi yazar ve gönderir. Durum ve istem tercihlerini localStorage'da saklar.

## Nasıl kullanılır?

Alt+S otomatik özeti aç/kapat; Alt+R şimdi çalıştır; Alt+X Ask panelini kapat; Alt+C canlı sohbeti aç/kapat; Alt+Shift+C bu video için sohbeti gizle/göster; Alt+P özel istem; Alt+O oynatma listesi modu; Alt+H tanılama; Alt+Q sıradaki ilk öğeyi kaldırır.

## Kapsam ve sınırlamalar

YouTube Ask özelliği hesabınızda etkin ve görünür olmalıdır. YouTube panelinin DOM/etiketleri değişirse otomasyon etkilenir; özeti YouTube'un kendi yapay zekâ özelliği üretir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Youtube-Otomatik-Soru-Sordur.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Youtube-Otomatik-Soru-Sordur.js)
