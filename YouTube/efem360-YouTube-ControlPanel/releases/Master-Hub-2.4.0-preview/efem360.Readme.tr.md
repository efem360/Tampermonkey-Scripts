# Master Hub 2.4.0 Önizleme Sürümü

**Betik:** `Master-Hub-2.4.0-preview.user.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube ve YouTube Music yardımcı işlevlerini daha az yer kaplayan, aranabilir bir merkezden yönetmek gerekir.

## Platformda tam olarak neyi değiştirir?

2.4.0 önizlemesi; minimal ve aranabilir merkezi panel yaklaşımını kullanır. Kaynakta modül durumları ve birden fazla yerleşik YouTube özelliği bulunur.

## Nasıl çalışır?

Panel modülleri Tampermonkey depolamasında saklar; YouTube, mobil YouTube, YouTube Music ve Studio sayfalarında çalışacak şekilde eşleşir. DOM gözlemcileri SPA geçişlerinde arayüzü günceller.

## Nasıl kullanılır?

Önizleme betiğini Tampermonkey'e kurup desteklenen YouTube sayfalarını yenileyin. Paneli betiğin arayüz girişinden açın; arama alanıyla modül/ayar bulun ve etkinleştirin.

## Kapsam ve sınırlamalar

Önizleme sürümüdür. Ana Master Hub ile aynı anda etkinleştirmeyin; aynı modüller ve depolama anahtarları çakışabilir. Özelliklerin kararlılığı nihai sürüm garantisi taşımaz.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Master-Hub-2.4.0-preview.user.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Master-Hub-2.4.0-preview.user.js](./Master-Hub-2.4.0-preview.user.js)
