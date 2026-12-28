# Master Hub 2.4.0 Önizleme Sürümü

**Betik:** `Master-Hub-2.4.0-preview.user.js`  
**Platform:** YouTube, YouTube Music and Studio

## Hangi sorunu çözer?

YouTube ve YouTube Music yardımcı işlevlerini aranabilir, daha az yer kaplayan tek panelden yönetmek gerekir.

## Platformda tam olarak neyi değiştirir?

2.4.0 önizlemesi minimal ve aranabilir merkezi panel yaklaşımını kullanır; birden fazla yerleşik modülün durumunu yönetir.

## Nasıl çalışır?

Modül durumlarını Tampermonkey depolamasında saklar; YouTube, mobil YouTube, YouTube Music ve Studio sayfalarında çalışır. DOM gözlemcileri sayfa geçişlerinde arayüzü yeniler.

## Nasıl kullanılır?

Önizleme betiğini Tampermonkey'e kurun, desteklenen YouTube sayfasını yenileyin ve panelden modülleri arayıp etkinleştirin.

## Kapsam ve sınırlamalar

Önizleme sürümüdür. Ana Master Hub ile aynı anda etkinleştirilmemelidir; ortak modüller ve depolama anahtarları çakışabilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Master-Hub-2.4.0-preview.user.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Master-Hub-2.4.0-preview.user.js)
