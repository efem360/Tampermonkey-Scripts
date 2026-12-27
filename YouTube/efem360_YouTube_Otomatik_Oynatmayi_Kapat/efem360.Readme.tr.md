# YouTube Otomatik Oynatmayı Kapat

**Betik:** `efem360-YouTube-Otomatik-Oynatmayi-Kapat.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Oynatma listesi, kanal tanıtımı, ana sayfa önizlemesi ve Shorts içerikleri kullanıcı istemeden otomatik başlayabilir.

## Platformda tam olarak neyi değiştirir?

Oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts için otomatik oynatma davranışını devre dışı bırakır.

## Nasıl çalışır?

Betik YouTube video/önizleme öğelerini ve otomatik oynatma kontrollerini izler; uygun öğelerde otomatik oynatma davranışını durdurur. MutationObserver yeni eklenen içerikleri takip eder.

## Nasıl kullanılır?

YouTube sayfasını açın; betik desteklediği yüzeylerde otomatik oynatmayı kendiliğinden engeller. Ayrı panel veya kısayol yoktur.

## Kapsam ve sınırlamalar

YouTube'un otomatik oynatma mekanizması farklı sayfa türlerinde değişebilir. Betik yalnızca kaynakta ele alınan otomatik oynatma senaryolarını kapsar.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Otomatik-Oynatmayi-Kapat.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Otomatik-Oynatmayi-Kapat.js](./efem360-YouTube-Otomatik-Oynatmayi-Kapat.js)
