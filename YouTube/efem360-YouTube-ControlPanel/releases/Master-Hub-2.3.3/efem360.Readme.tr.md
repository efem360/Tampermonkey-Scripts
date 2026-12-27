# Master Hub 2.3.3 Ana Userscript

**Betik:** `Master-Hub.user.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube özelliklerini farklı betikler arasında dağınık tutmak yerine tek bir yönetim panelinde toplamak gerekir.

## Platformda tam olarak neyi değiştirir?

2.3.3 sürümündeki merkezi kontrol panelini ve entegre modül paketini sunar. Kaynakta 18 modüllü panel yaklaşımı ile abone kanal vurgulama, abonelik filtresi, sohbet, hız, Katıl'a özel içerik, kompakt görünüm, Music ve otomatik özet gibi modül blokları yer alır.

## Nasıl çalışır?

Panel, modül durumlarını Tampermonkey depolamasında saklar; her modül kendi eşleşme/izin tanımına göre YouTube yüzeyinde çalışır. YouTube SPA geçişleri MutationObserver ile izlenir.

## Nasıl kullanılır?

Tampermonkey'e kurup YouTube'u yenileyin. Panelden modülleri etkinleştirin ve sunulan ayarları düzenleyin. Aynı işlevleri sağlayan bağımsız betikleri ayrıca etkin tutmayın.

## Kapsam ve sınırlamalar

2.3.3 sürümüdür; 2.4.0 önizlemesiyle aynı değildir. Dosya birden fazla userscript bloğu içerdiğinden çoklu blokları destekleyen userscript yöneticisi gerekir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Master-Hub.user.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Master-Hub.user.js](./Master-Hub.user.js)
