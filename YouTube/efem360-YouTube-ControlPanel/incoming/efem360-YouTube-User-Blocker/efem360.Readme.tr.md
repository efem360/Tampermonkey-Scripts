# YouTube Kullanıcı Engelleyici

**Betik:** `efem360-YouTube-Kullanici-Engelleyici.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Belirli kanalların videolarını ve yorumlarını akışta tekrar tekrar görmek istemeyen kullanıcıların her içeriği ayrı ayrı gizlemesi gerekir.

## Platformda tam olarak neyi değiştirir?

Kara listeye alınan kanalların videolarını ve yorumlarını gizler; beyaz liste ve Shorts gizleme seçenekleri sunar.

## Nasıl çalışır?

Kanal/yazar bilgilerini kayıtlı listelerle karşılaştırır; eşleşen kart ve yorumları gizler. Liste tercihlerini userscript depolamasında tutar.

## Nasıl kullanılır?

Betiğin menü/arayüzünden kanal veya kullanıcıyı kara listeye ekleyin. İstisnaları beyaz listeye alın ve Shorts seçeneğini ihtiyacınıza göre ayarlayın.

## Kapsam ve sınırlamalar

Embed ve canlı sohbet sayfaları kapsam dışıdır. Kanal bilgisi sayfada bulunamazsa eşleşme yapılamaz; DOM değişiklikleri filtrelemeyi etkiler.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Kullanici-Engelleyici.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Kullanici-Engelleyici.js)
