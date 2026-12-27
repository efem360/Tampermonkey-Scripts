# Master Hub 2.2.0 Bağımsız Kopya

**Betik:** `efem360-Master-Hub.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube yardımcı modüllerini tek panelden yönetmek ve eski 2.2.0 davranışını ayrı bir dosyada korumak gerekir.

## Platformda tam olarak neyi değiştirir?

YouTube Master Hub 2.2.0 sürümünün bağımsız kopyasıdır; merkezi modül paneli ve sürümde yer alan entegre YouTube özelliklerini içerir.

## Nasıl çalışır?

Modül durumlarını Tampermonkey depolamasında saklar; sayfa geçişlerini ve dinamik YouTube öğelerini izler. Beğenmeme bilgisi için Return YouTube Dislike servisine bağlanır.

## Nasıl kullanılır?

Tampermonkey'e kurup YouTube sayfasını yenileyin. Panelden kullanılabilir modülleri açıp kapatın ve ilgili ayarları düzenleyin.

## Kapsam ve sınırlamalar

Eski 2.2.0 sürümüdür. `YouTube/efem360-YouTube-ControlPanel` altındaki daha yeni sürümlerle aynı anda çalıştırılması önerilmez; ortak arayüz ve depolama anahtarları çakışabilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-Master-Hub.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-Master-Hub.js](./efem360-Master-Hub.js)
