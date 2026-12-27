# YouTube Master Hub 2.2.0

**Betik:** `Master-Hub.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube üzerindeki birden fazla yardımcı betiği ve arayüz davranışını ayrı ayrı yönetmek yerine tek noktadan kontrol etmek gerekir.

## Platformda tam olarak neyi değiştirir?

YouTube için merkezi kontrol paneli ve birden fazla yerleşik modül sunar. Kaynakta modül etkinleştirme/değer saklama, beğeni otomasyonu, engelleme/filtreleme, Shorts ve yorum kontrolleri ile beğenmeme verisi gösterimi gibi işlevler bulunur.

## Nasıl çalışır?

Panel modül durumlarını Tampermonkey depolamasında saklar; YouTube'un SPA gezinmesini ve dinamik DOM eklemelerini gözlemleyerek etkin modülleri yeni içeriklerde de uygular. Beğenmeme sayıları için Return YouTube Dislike servisine istek atar.

## Nasıl kullanılır?

Userscript'i Tampermonkey'e kurup YouTube'u yenileyin. Paneli sayfada veya Tampermonkey menü komutunda sunulan girişten açın; modülleri tek tek etkinleştirip ayarlarını panelde değiştirin.

## Kapsam ve sınırlamalar

Bu dosya 2.2.0 sürümünün arşivlenmiş/bağımsız kopyasıdır. Bazı özellikler YouTube DOM'una ve harici Return YouTube Dislike servisine bağlıdır; YouTube değişiklikleri uyumluluğu etkileyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Master-Hub.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Master-Hub.js](./Master-Hub.js)
