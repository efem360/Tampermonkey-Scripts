# YouTube Kullanıcı Engelleyici

**Betik:** `efem360-YouTube-Kullanici-Engelleyici.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Belirli kanalların içeriklerini ana sayfa, arama ve yorumlarda tekrar tekrar görmek istemeyen kullanıcılar için merkezi engelleme gerekir.

## Platformda tam olarak neyi değiştirir?

Kara liste ve beyaz liste mantığıyla kanal içeriklerini filtreler; eşleşen video ve yorumları gizler, Shorts için ayrı gizleme seçeneği sunar.

## Nasıl çalışır?

Kanal/yorum yazarı bilgilerini listelerle karşılaştırır; eşleşen kartları ve yorumları DOM'dan gizler. Liste ve seçenekler userscript depolamasında tutulur; YouTube SPA geçişlerinde tarama yenilenir.

## Nasıl kullanılır?

YouTube'da betiğin menü/arayüzünden kullanıcı veya kanal ekleyerek kara listeyi oluşturun. İstisna tutmak istediğiniz kanalları beyaz listeye ekleyin; Shorts gizleme seçeneğini ihtiyaca göre kullanın.

## Kapsam ve sınırlamalar

Embed ve canlı sohbet sayfaları kapsam dışıdır. Kanal kimliğinin sayfada bulunması gerekir; YouTube'un yorum ve kart yapısı değişirse bazı öğeler kaçabilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Kullanici-Engelleyici.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Kullanici-Engelleyici.js](./efem360-YouTube-Kullanici-Engelleyici.js)
